import React from 'react';
import { motion } from 'framer-motion';

interface PageContainerProps {
  title: string;
}

export const PageContainer: React.FC<PageContainerProps> = ({ title }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="w-full min-h-[calc(100vh-144px)] flex flex-col items-center justify-center text-center select-none"
    >
      <h1 className="text-2xl font-semibold text-[#111827] tracking-tight">
        {title}
      </h1>
      <p className="mt-2 text-xs font-medium text-[#6B7280] uppercase tracking-wider">
        RescueLens AI &bull; Application Shell Placeholder
      </p>
    </motion.div>
  );
};
