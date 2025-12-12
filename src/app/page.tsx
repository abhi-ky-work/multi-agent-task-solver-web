'use client';

import { motion } from 'framer-motion';
import { TaskInput, AgentTimeline, ResultsPanel } from '@/components';
import { useTaskStore } from '@/lib/store';

export default function Home() {
  const { status, error } = useTaskStore();

  return (
    <div className="min-h-screen bg-[#0f0f14] text-gray-100">
      {/* Animated background gradient */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-indigo-900/20 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-900/20 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-[#1a1b26]">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  Multi-Agent Task Solver
                </h1>
                <p className="text-xs text-gray-500">
                  AI-Powered Business Intelligence
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                System Online
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        {/* Hero section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mb-4">
            Orchestrate AI Agents to{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Solve Complex Tasks
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Enter a business request in plain language. Our multi-agent system will analyze,
            research, process, and deliver structured results with real-time progress tracking.
          </p>
        </motion.div>

        {/* Agent Timeline */}
        <AgentTimeline />

        {/* Results Panel */}
        <ResultsPanel />

        {/* Error display */}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 p-4 rounded-xl bg-red-950/50 border-2 border-red-500/50 max-w-3xl mx-auto"
          >
            <div className="flex items-center gap-3">
              <svg
                className="w-5 h-5 text-red-400 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h3 className="font-medium text-red-400">Error occurred</h3>
                <p className="text-sm text-red-300/80">{error}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Task Input */}
        <div className='h-20'> </div>
        <TaskInput />

       

    

        {/* How it works section - show only when idle */}
        {status === 'idle' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <h3 className="text-center text-lg font-semibold text-gray-300 mb-8">
              How It Works
            </h3>
            <div className="grid sm:grid-cols-4 gap-6">
              {[
                {
                  icon: '📝',
                  title: 'Input',
                  desc: 'Describe your business request in natural language',
                },
                {
                  icon: '🧠',
                  title: 'Planning',
                  desc: 'AI analyzes and determines required agents',
                },
                {
                  icon: '⚡',
                  title: 'Execution',
                  desc: 'Specialized agents work on subtasks',
                },
                {
                  icon: '📊',
                  title: 'Results',
                  desc: 'Aggregated insights with visualizations',
                },
              ].map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="relative p-5 rounded-xl bg-[#1a1b26] border-2 border-[#2a2b3d] text-center"
                >
                  <div className="text-3xl mb-3">{step.icon}</div>
                  <h4 className="font-semibold text-gray-200 mb-1">{step.title}</h4>
                  <p className="text-xs text-gray-500">{step.desc}</p>
                  
                  {/* Connector line */}
                  {index < 3 && (
                    <div className="hidden sm:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-[#2a2b3d] to-indigo-500/50" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#1a1b26] mt-16">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600">
              Multi-Agent Task Solver • Built with Next.js & FastAPI
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-600">
              <span>Real-time SSE</span>
              <span>•</span>
              <span>Zustand State</span>
              <span>•</span>
              <span>Framer Motion</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
