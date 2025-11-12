'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Choice } from '@/types';

interface ChoiceInputProps {
  onSubmit: (choiceA: Choice, choiceB: Choice) => void;
}

export default function ChoiceInput({ onSubmit }: ChoiceInputProps) {
  const [choiceA, setChoiceA] = useState({ title: '', description: '' });
  const [choiceB, setChoiceB] = useState({ title: '', description: '' });
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: string[] = [];

    if (!choiceA.title.trim()) newErrors.push('Please enter a title for Choice A');
    if (!choiceA.description.trim()) newErrors.push('Please enter a description for Choice A');
    if (!choiceB.title.trim()) newErrors.push('Please enter a title for Choice B');
    if (!choiceB.description.trim()) newErrors.push('Please enter a description for Choice B');

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors([]);

    const choiceAObj: Choice = {
      id: 'a',
      title: choiceA.title,
      description: choiceA.description,
    };

    const choiceBObj: Choice = {
      id: 'b',
      title: choiceB.title,
      description: choiceB.description,
    };

    onSubmit(choiceAObj, choiceBObj);
  };

  const examples = [
    {
      a: { title: 'Take the corporate job', description: 'Accept the high-paying position at a Fortune 500 company with great benefits' },
      b: { title: 'Start my own business', description: 'Launch the startup I\'ve been planning with my savings' },
    },
    {
      a: { title: 'Move to the big city', description: 'Relocate to New York for career opportunities and city life' },
      b: { title: 'Stay in my hometown', description: 'Build my life in the community where I grew up' },
    },
    {
      a: { title: 'Go to graduate school', description: 'Pursue a Master\'s degree in my field of interest' },
      b: { title: 'Join the workforce', description: 'Start working immediately and gain real-world experience' },
    },
  ];

  const loadExample = (example: typeof examples[0]) => {
    setChoiceA(example.a);
    setChoiceB(example.b);
    setErrors([]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-center mb-8 text-white">
        Enter Your Two Life Choices
      </h2>

      <div className="mb-6">
        <p className="text-center text-purple-200 mb-4">Try an example:</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {examples.map((example, idx) => (
            <button
              key={idx}
              onClick={() => loadExample(example)}
              className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg text-sm transition-colors"
            >
              {example.a.title} vs {example.b.title}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Choice A */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="glass rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-xl">
                A
              </div>
              <h3 className="text-xl font-semibold text-white">Choice A</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-200 mb-2">
                Title
              </label>
              <input
                type="text"
                value={choiceA.title}
                onChange={(e) => setChoiceA({ ...choiceA, title: e.target.value })}
                placeholder="e.g., Take the corporate job"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                maxLength={100}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-200 mb-2">
                Description
              </label>
              <textarea
                value={choiceA.description}
                onChange={(e) => setChoiceA({ ...choiceA, description: e.target.value })}
                placeholder="Describe this choice in detail..."
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                maxLength={500}
              />
            </div>
          </motion.div>

          {/* Choice B */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="glass rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center font-bold text-xl">
                B
              </div>
              <h3 className="text-xl font-semibold text-white">Choice B</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-200 mb-2">
                Title
              </label>
              <input
                type="text"
                value={choiceB.title}
                onChange={(e) => setChoiceB({ ...choiceB, title: e.target.value })}
                placeholder="e.g., Start my own business"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                maxLength={100}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-200 mb-2">
                Description
              </label>
              <textarea
                value={choiceB.description}
                onChange={(e) => setChoiceB({ ...choiceB, description: e.target.value })}
                placeholder="Describe this choice in detail..."
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 h-32 resize-none"
                maxLength={500}
              />
            </div>
          </motion.div>
        </div>

        {errors.length > 0 && (
          <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4">
            <ul className="list-disc list-inside text-red-200">
              {errors.map((error, idx) => (
                <li key={idx}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-12 py-4 rounded-full text-lg font-bold shadow-2xl hover:shadow-purple-500/50 transition-shadow"
          >
            Generate My Futures
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}
