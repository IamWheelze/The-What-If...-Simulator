'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ChoiceInput from '@/components/ChoiceInput';
import LoadingScreen from '@/components/LoadingScreen';
import ScenarioPlayer from '@/components/ScenarioPlayer';
import { generateScenarios } from '@/lib/scenarioGenerator';
import { Choice, SimulationResult } from '@/types';

type AppState = 'input' | 'loading' | 'viewing-a' | 'viewing-b' | 'comparison';

export default function SimulatorPage() {
  const [state, setState] = useState<AppState>('input');
  const [result, setResult] = useState<SimulationResult | null>(null);

  const handleSubmit = async (choiceA: Choice, choiceB: Choice) => {
    setState('loading');

    try {
      const simulationResult = await generateScenarios(choiceA, choiceB);
      setResult(simulationResult);
      setState('viewing-a');
    } catch (error) {
      console.error('Error generating scenarios:', error);
      alert('An error occurred while generating scenarios. Please try again.');
      setState('input');
    }
  };

  const handleScenarioAComplete = () => {
    setState('viewing-b');
  };

  const handleScenarioBComplete = () => {
    setState('comparison');
  };

  const handleRestart = () => {
    setState('input');
    setResult(null);
  };

  if (state === 'loading') {
    return <LoadingScreen />;
  }

  if (state === 'viewing-a' && result) {
    return (
      <ScenarioPlayer
        scenario={result.scenarioA}
        color="blue"
        onComplete={handleScenarioAComplete}
      />
    );
  }

  if (state === 'viewing-b' && result) {
    return (
      <ScenarioPlayer
        scenario={result.scenarioB}
        color="purple"
        onComplete={handleScenarioBComplete}
      />
    );
  }

  if (state === 'comparison' && result) {
    return (
      <div className="min-h-screen gradient-bg p-4 py-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white mb-12"
          >
            <h1 className="text-5xl font-bold mb-4">Your Two Futures</h1>
            <p className="text-xl text-purple-200">
              Now that you&apos;ve seen both paths, which resonates with you?
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Scenario A Summary */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-3xl p-8 text-white"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center font-bold text-2xl">
                  A
                </div>
                <h2 className="text-2xl font-bold">{result.scenarioA.choice.title}</h2>
              </div>

              <p className="text-purple-200 mb-6">{result.scenarioA.summary}</p>

              <div className="space-y-3 mb-6">
                <h3 className="font-semibold text-lg mb-3">Life Metrics</h3>
                {Object.entries(result.scenarioA.metrics).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="capitalize text-sm">{key}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-white/10 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-full rounded-full"
                          style={{ width: `${value}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold w-12">{Math.round(value)}%</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass rounded-xl p-4">
                <div className="text-sm text-purple-300 mb-1">Overall Satisfaction</div>
                <div className="text-3xl font-bold">
                  {Math.round(
                    Object.values(result.scenarioA.metrics).reduce((a, b) => a + b, 0) /
                    Object.values(result.scenarioA.metrics).length
                  )}%
                </div>
              </div>
            </motion.div>

            {/* Scenario B Summary */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass rounded-3xl p-8 text-white"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center font-bold text-2xl">
                  B
                </div>
                <h2 className="text-2xl font-bold">{result.scenarioB.choice.title}</h2>
              </div>

              <p className="text-purple-200 mb-6">{result.scenarioB.summary}</p>

              <div className="space-y-3 mb-6">
                <h3 className="font-semibold text-lg mb-3">Life Metrics</h3>
                {Object.entries(result.scenarioB.metrics).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="capitalize text-sm">{key}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-white/10 rounded-full h-2">
                        <div
                          className="bg-purple-500 h-full rounded-full"
                          style={{ width: `${value}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold w-12">{Math.round(value)}%</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass rounded-xl p-4">
                <div className="text-sm text-purple-300 mb-1">Overall Satisfaction</div>
                <div className="text-3xl font-bold">
                  {Math.round(
                    Object.values(result.scenarioB.metrics).reduce((a, b) => a + b, 0) /
                    Object.values(result.scenarioB.metrics).length
                  )}%
                </div>
              </div>
            </motion.div>
          </div>

          {/* Key Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass rounded-3xl p-8 text-white mb-8"
          >
            <h2 className="text-2xl font-bold mb-6 text-center">Reflection Points</h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl mb-2">🎯</div>
                <h3 className="font-semibold mb-2">Consider Your Values</h3>
                <p className="text-sm text-purple-200">
                  Which future aligns better with what truly matters to you?
                </p>
              </div>
              <div>
                <div className="text-4xl mb-2">💭</div>
                <h3 className="font-semibold mb-2">Think Long-Term</h3>
                <p className="text-sm text-purple-200">
                  Beyond immediate gratification, which path serves your future self?
                </p>
              </div>
              <div>
                <div className="text-4xl mb-2">⚖️</div>
                <h3 className="font-semibold mb-2">Balance Trade-offs</h3>
                <p className="text-sm text-purple-200">
                  Every choice has trade-offs. Which ones can you live with?
                </p>
              </div>
            </div>
          </motion.div>

          {/* Actions */}
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setState('viewing-a')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-colors"
            >
              Rewatch Scenario A
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setState('viewing-b')}
              className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-full font-semibold transition-colors"
            >
              Rewatch Scenario B
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRestart}
              className="glass hover:bg-white/10 text-white px-8 py-3 rounded-full font-semibold transition-colors"
            >
              Try Different Choices
            </motion.button>
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass hover:bg-white/10 text-white px-8 py-3 rounded-full font-semibold transition-colors"
              >
                Back to Home
              </motion.button>
            </Link>
          </div>

          <p className="text-center text-purple-300 text-sm mt-8">
            Remember: These are simulations based on potential outcomes.
            Your actual future will be shaped by countless factors and your ongoing choices.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg p-4 py-12">
      <div className="mb-8 text-center">
        <Link href="/" className="text-white hover:text-purple-200 transition-colors">
          ← Back to Home
        </Link>
      </div>
      <ChoiceInput onSubmit={handleSubmit} />
    </div>
  );
}
