import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-2xl mx-auto mt-12 p-6 bg-red-50 border-2 border-red-200 rounded-2xl"
    >
      <div className="flex items-center gap-3">
        <AlertCircle className="text-red-500 flex-shrink-0" size={24} />
        <div>
          <h3 className="text-red-800 font-semibold text-lg mb-1">Error</h3>
          <p className="text-red-600">{message}</p>
        </div>
      </div>
    </motion.div>
  );
};
