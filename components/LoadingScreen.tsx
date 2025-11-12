'use client';

import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="text-center text-white">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-24 h-24 mx-auto mb-8 rounded-full border-4 border-white/30 border-t-white"
        />

        <h2 className="text-3xl font-bold mb-4">Simulating Your Futures...</h2>

        <div className="space-y-2 text-purple-200">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Analyzing life trajectories...
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Generating realistic scenarios...
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            Computing outcomes...
          </motion.p>
        </div>

        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 3 }}
          className="mt-8 h-2 bg-white/20 rounded-full overflow-hidden mx-auto max-w-md"
        >
          <div className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full" />
        </motion.div>
      </div>
    </div>
  );
}
