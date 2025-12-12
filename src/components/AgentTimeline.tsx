'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useTaskStore } from '@/lib/store';
import { useSSE } from '@/hooks/useSSE';
import { AgentCard } from './AgentCard';

export function AgentTimeline() {
  const { agents, status, result } = useTaskStore();
  const { retryAgent } = useSSE();

  // Don't show if idle
  if (status === 'idle') return null;

  const taskId = result?.task_id || agents[0]?.agent_id?.split('-')[0];

  const handleRetry = (agent: typeof agents[0]) => {
    if (taskId) {
      retryAgent(taskId, agent.agent_type, agent.agent_id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-3xl mx-auto mt-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-200 flex items-center gap-2">
          <span className="text-indigo-400">⚡</span>
          Agent Pipeline
        </h2>
        
        {/* Overall status badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            status === 'planning'
              ? 'bg-yellow-500/20 text-yellow-400'
              : status === 'running'
              ? 'bg-indigo-500/20 text-indigo-400'
              : status === 'completed'
              ? 'bg-emerald-500/20 text-emerald-400'
              : 'bg-red-500/20 text-red-400'
          }`}
        >
          {status === 'planning' && '🧠 Planning...'}
          {status === 'running' && '⚡ Running'}
          {status === 'completed' && '✅ Completed'}
          {status === 'error' && '❌ Error'}
        </motion.div>
      </div>

      {/* Planning state */}
      {status === 'planning' && agents.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center p-8 rounded-xl bg-[#1a1b26] border-2 border-[#2a2b3d]"
        >
          <div className="flex flex-col items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full"
            />
            <p className="text-gray-400">Analyzing your request and planning agents...</p>
          </div>
        </motion.div>
      )}

      {/* Agent cards */}
      <AnimatePresence mode="popLayout">
        <div className="space-y-3">
          {agents.map((agent, index) => (
            <AgentCard
              key={agent.agent_id}
              agent={agent}
              index={index}
              onRetry={agent.status === 'failed' ? () => handleRetry(agent) : undefined}
            />
          ))}
        </div>
      </AnimatePresence>

      {/* Connection lines between agents */}
      {agents.length > 1 && (
        <div className="absolute left-[2.35rem] top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500/50 via-purple-500/50 to-emerald-500/50 -z-10" />
      )}
    </motion.div>
  );
}

