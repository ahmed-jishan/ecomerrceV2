'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Construction } from 'lucide-react';

export default function AdminCategoriesPage() {
  return (
    <motion.div
      initial={ opacity: 0, y: 20 }
      animate={ opacity: 1, y: 0 }
      className="flex flex-col items-center justify-center py-20"
    >
      <div className="w-20 h-20 rounded-2xl bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center mb-6">
        <Construction className="w-10 h-10 text-primary-600" />
      </div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Categories</h1>
      <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
        This feature is coming soon. Stay tuned for updates!
      </p>
    </motion.div>
  );
}
