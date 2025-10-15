import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Post } from '../types';
// import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onClick: () => void;
  index: number;
}

export const PostCard = ({ post, onClick, index }: PostCardProps) => {
  const excerpt = post.body.substring(0, 80) + '...';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
    >
      <div className="h-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"></div>
      <div className="p-6">
        <motion.h2
          className="text-xl font-bold mb-3 text-gray-800 group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-blue-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300"
        >
          {post.title}
        </motion.h2>
        <p className="text-gray-600 mb-4 leading-relaxed">{excerpt}</p>
        <button
          onClick={onClick}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-medium hover:from-cyan-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Read More
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowRight size={18} />
          </motion.div>
        </button>
      </div>
    </motion.div>
  );
};
