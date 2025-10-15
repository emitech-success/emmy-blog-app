import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Calendar } from 'lucide-react';
import type { Post, User as UserType } from '../types';
import { fetchPostById, fetchUserById } from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';


export const PostDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [author, setAuthor] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPostAndAuthor = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError(null);
        const postData = await fetchPostById(parseInt(id));
        setPost(postData);

        const userData = await fetchUserById(postData.userId);
        setAuthor(userData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load post details');
      } finally {
        setLoading(false);
      }
    };

    loadPostAndAuthor();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 py-12 px-4">
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 py-12 px-4">
        <ErrorMessage message="Post not found" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 bg-white text-gray-700 rounded-full font-medium hover:bg-gray-50 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          <ArrowLeft size={18} />
          Back to Home
        </motion.button>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="h-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"></div>

          <div className="p-8 md:p-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="uppercase text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 bg-clip-text text-transparent leading-tight"
            >
              {post.title}
            </motion.h1>

            {author && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {author.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-gray-700 font-semibold">
                      <User size={16} />
                      <span>{author.name}</span>
                    </div>
                    <div className="text-sm text-gray-500">@{author.username}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar size={16} />
                  <span className="text-sm">Published Today</span>
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="prose prose-lg max-w-none"
            >
              <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
                {post.body}
              </p>
            </motion.div>

            {author && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mt-12 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl border border-cyan-100"
              >
                <h3 className="text-lg font-bold text-gray-800 mb-3">About the Author</h3>
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">{author.name}</span> works at {author.company.name}
                </p>
                <p className="text-gray-600 text-sm italic">{author.company.catchPhrase}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
                  <span>📧 {author.email}</span>
                  <span>🌐 {author.website}</span>
                </div>
              </motion.div>
            )}
          </div>
        </motion.article>
      </div>
    </div>
  );
};
