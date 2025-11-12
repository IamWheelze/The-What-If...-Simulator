'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
            What If...?
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-purple-100">
            The paths we choose define who we become.
          </p>
          <p className="text-lg md:text-xl mb-12 text-purple-200 max-w-2xl mx-auto">
            Enter two potential life choices and witness hyper-realistic simulations
            of your life five years from now. Each decision creates a different timeline.
            Which future will you choose?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="space-y-6"
        >
          <div className="glass rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="text-4xl mb-2">1️⃣</div>
                <h3 className="font-semibold mb-2">Enter Your Choices</h3>
                <p className="text-purple-200 text-sm">
                  Describe two different paths you could take in life
                </p>
              </div>
              <div>
                <div className="text-4xl mb-2">2️⃣</div>
                <h3 className="font-semibold mb-2">AI Generates Futures</h3>
                <p className="text-purple-200 text-sm">
                  Advanced AI simulates realistic outcomes for each choice
                </p>
              </div>
              <div>
                <div className="text-4xl mb-2">3️⃣</div>
                <h3 className="font-semibold mb-2">Experience Your Futures</h3>
                <p className="text-purple-200 text-sm">
                  Watch immersive simulations of your life 5 years ahead
                </p>
              </div>
            </div>
          </div>

          <Link href="/simulator">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-900 px-12 py-4 rounded-full text-xl font-bold shadow-2xl hover:shadow-purple-500/50 transition-shadow"
            >
              Start Your Simulation
            </motion.button>
          </Link>

          <p className="text-sm text-purple-300 mt-8">
            ⚠️ This is a simulation for entertainment and reflection purposes.
            Always consult professionals for major life decisions.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
