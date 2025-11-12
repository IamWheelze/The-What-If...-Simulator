'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scenario } from '@/types';

interface ScenarioPlayerProps {
  scenario: Scenario;
  color: 'blue' | 'purple';
  onComplete?: () => void;
}

export default function ScenarioPlayer({ scenario, color, onComplete }: ScenarioPlayerProps) {
  const [currentPhase, setCurrentPhase] = useState<'intro' | 'timeline' | 'metrics' | 'conclusion'>('intro');
  const [timelineIndex, setTimelineIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const colorClasses = {
    blue: {
      gradient: 'from-blue-600 to-blue-800',
      bg: 'bg-blue-500',
      text: 'text-blue-400',
      border: 'border-blue-500',
    },
    purple: {
      gradient: 'from-purple-600 to-purple-800',
      bg: 'bg-purple-500',
      text: 'text-purple-400',
      border: 'border-purple-500',
    },
  };

  const colors = colorClasses[color];

  useEffect(() => {
    if (!isPlaying) return;

    let timer: NodeJS.Timeout;

    if (currentPhase === 'intro') {
      timer = setTimeout(() => setCurrentPhase('timeline'), 4000);
    } else if (currentPhase === 'timeline') {
      if (timelineIndex < scenario.timeline.length - 1) {
        timer = setTimeout(() => setTimelineIndex(timelineIndex + 1), 2000);
      } else {
        timer = setTimeout(() => setCurrentPhase('metrics'), 2000);
      }
    } else if (currentPhase === 'metrics') {
      timer = setTimeout(() => setCurrentPhase('conclusion'), 4000);
    } else if (currentPhase === 'conclusion') {
      timer = setTimeout(() => {
        onComplete?.();
      }, 5000);
    }

    return () => clearTimeout(timer);
  }, [currentPhase, timelineIndex, isPlaying, scenario.timeline.length, onComplete]);

  const MetricBar = ({ label, value }: { label: string; value: number }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm font-bold">{Math.round(value)}%</span>
      </div>
      <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full ${colors.bg} rounded-full`}
        />
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.gradient} flex items-center justify-center p-4`}>
      <div className="max-w-4xl w-full">
        {/* Playback Controls */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="glass px-6 py-2 rounded-full text-white font-medium hover:bg-white/10 transition-colors"
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            onClick={() => {
              setCurrentPhase('intro');
              setTimelineIndex(0);
              setIsPlaying(true);
            }}
            className="glass px-6 py-2 rounded-full text-white font-medium hover:bg-white/10 transition-colors"
          >
            ↻ Restart
          </button>
        </div>

        <AnimatePresence mode="wait">
          {/* INTRO PHASE */}
          {currentPhase === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="glass rounded-3xl p-12 text-center text-white"
            >
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className={`inline-block px-6 py-3 ${colors.bg} rounded-full mb-6 text-2xl font-bold`}>
                  Choice {scenario.choice.id.toUpperCase()}
                </div>
                <h1 className="text-5xl font-bold mb-6">
                  {scenario.choice.title}
                </h1>
                <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
                  {scenario.choice.description}
                </p>
                <div className="inline-block px-6 py-2 bg-white/10 rounded-full text-sm">
                  Five years from now...
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* TIMELINE PHASE */}
          {currentPhase === 'timeline' && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass rounded-3xl p-8 text-white"
            >
              <h2 className="text-3xl font-bold mb-8 text-center">Your Journey</h2>

              <div className="space-y-6 max-h-96 overflow-y-auto">
                {scenario.timeline.slice(0, timelineIndex + 1).map((event, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`flex gap-4 ${idx === timelineIndex ? 'scale-105' : 'opacity-70'}`}
                  >
                    <div className="flex-shrink-0">
                      <div className={`w-12 h-12 rounded-full ${colors.bg} flex items-center justify-center font-bold`}>
                        Y{event.year + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">{event.title}</h3>
                        <span className="text-xs px-2 py-1 rounded-full bg-white/10">
                          {event.month}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          event.impact === 'positive' ? 'bg-green-500/30' :
                          event.impact === 'negative' ? 'bg-red-500/30' :
                          'bg-gray-500/30'
                        }`}>
                          {event.impact === 'positive' ? '📈' : event.impact === 'negative' ? '📉' : '➡️'}
                        </span>
                      </div>
                      <p className="text-purple-200 text-sm">{event.description}</p>
                      <span className="text-xs text-purple-300 uppercase">{event.category}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 text-center text-sm text-purple-300">
                Event {timelineIndex + 1} of {scenario.timeline.length}
              </div>
            </motion.div>
          )}

          {/* METRICS PHASE */}
          {currentPhase === 'metrics' && (
            <motion.div
              key="metrics"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass rounded-3xl p-8 text-white"
            >
              <h2 className="text-3xl font-bold mb-8 text-center">Life Metrics After 5 Years</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <MetricBar label="Overall Happiness" value={scenario.metrics.happiness} />
                  <MetricBar label="Career Success" value={scenario.metrics.career} />
                  <MetricBar label="Relationships" value={scenario.metrics.relationships} />
                </div>
                <div>
                  <MetricBar label="Health & Wellness" value={scenario.metrics.health} />
                  <MetricBar label="Financial Stability" value={scenario.metrics.wealth} />
                  <MetricBar label="Personal Fulfillment" value={scenario.metrics.fulfillment} />
                </div>
              </div>

              <div className="mt-8 text-center">
                <div className="inline-block px-6 py-3 bg-white/10 rounded-2xl">
                  <div className="text-sm text-purple-300 mb-1">Overall Life Satisfaction</div>
                  <div className="text-4xl font-bold">
                    {Math.round(
                      Object.values(scenario.metrics).reduce((a, b) => a + b, 0) /
                      Object.values(scenario.metrics).length
                    )}%
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* CONCLUSION PHASE */}
          {currentPhase === 'conclusion' && (
            <motion.div
              key="conclusion"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass rounded-3xl p-12 text-white text-center"
            >
              <h2 className="text-4xl font-bold mb-8">Your Future Self</h2>

              <div className="mb-8">
                <p className="text-xl leading-relaxed text-purple-100">
                  {scenario.finalOutlook}
                </p>
              </div>

              <div className="glass rounded-2xl p-6 mb-8">
                <h3 className="font-semibold mb-4 text-lg">Key Highlights</h3>
                <ul className="space-y-2 text-left">
                  {scenario.keyMoments.map((moment, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-yellow-400">✨</span>
                      <span className="text-purple-200">{moment}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`inline-block px-8 py-4 ${colors.bg} rounded-full text-xl font-bold`}>
                Choice {scenario.choice.id.toUpperCase()}: {scenario.choice.title}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Indicator */}
        <div className="mt-8 flex justify-center gap-2">
          {['intro', 'timeline', 'metrics', 'conclusion'].map((phase) => (
            <div
              key={phase}
              className={`h-2 w-16 rounded-full transition-all ${
                currentPhase === phase ? colors.bg : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
