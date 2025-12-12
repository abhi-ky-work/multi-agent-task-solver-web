'use client';

import { motion } from 'framer-motion';
import type { Agent } from '@/lib/types';

interface AgentCardProps {
  agent: Agent;
  index: number;
  onRetry?: () => void;
  isRetrying?: boolean;
}

const statusColors = {
  pending: {
    bg: 'bg-gray-800',
    border: 'border-gray-700',
    text: 'text-gray-400',
    progress: 'bg-gray-600',
  },
  running: {
    bg: 'bg-indigo-950/50',
    border: 'border-indigo-500/50',
    text: 'text-indigo-400',
    progress: 'bg-gradient-to-r from-indigo-500 to-purple-500',
  },
  completed: {
    bg: 'bg-emerald-950/50',
    border: 'border-emerald-500/50',
    text: 'text-emerald-400',
    progress: 'bg-emerald-500',
  },
  failed: {
    bg: 'bg-red-950/50',
    border: 'border-red-500/50',
    text: 'text-red-400',
    progress: 'bg-red-500',
  },
};

const statusIcons = {
  pending: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  running: (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    </motion.div>
  ),
  completed: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  failed: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

export function AgentCard({ agent, index, onRetry, isRetrying }: AgentCardProps) {
  const colors = statusColors[agent.status];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className={`relative p-4 rounded-xl border-2 ${colors.bg} ${colors.border} transition-all duration-300`}
    >
      {/* Glow effect for running state */}
      {agent.status === 'running' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-xl bg-indigo-500/10 blur-xl -z-10"
        />
      )}

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Status icon */}
          <div className={`flex-shrink-0 ${colors.text}`}>
            {statusIcons[agent.status]}
          </div>

          {/* Agent info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-100 truncate">
              {agent.agent_name}
            </h3>
            <p className={`text-sm truncate ${colors.text}`}>
              {agent.message}
            </p>
          </div>
        </div>

        {/* Retry button for failed agents */}
        {agent.status === 'failed' && onRetry && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onRetry}
            disabled={isRetrying}
            className="flex-shrink-0 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 text-sm font-medium transition-colors disabled:opacity-50"
          >
            {isRetrying ? 'Retrying...' : 'Retry'}
          </motion.button>
        )}

        {/* Progress percentage */}
        {agent.status !== 'pending' && (
          <span className={`flex-shrink-0 text-sm font-mono ${colors.text}`}>
            {agent.progress}%
          </span>
        )}
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${agent.progress}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className={`h-full rounded-full ${colors.progress}`}
        />
      </div>

      {/* Error message */}
      {agent.error && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-2 text-xs text-red-400 bg-red-500/10 p-2 rounded-lg"
        >
          ⚠️ {agent.error}
        </motion.p>
      )}
    </motion.div>
  );
}

