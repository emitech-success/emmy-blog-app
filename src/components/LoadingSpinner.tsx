import { motion } from 'framer-motion';

export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <motion.div
        className="relative w-20 h-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-cyan-500 border-r-blue-500"></div>
        <motion.div
          className="absolute inset-2 rounded-full border-4 border-transparent border-t-purple-500 border-r-pink-500"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        ></motion.div>
      </motion.div>
    </div>
  );
};
