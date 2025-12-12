'use client';

import { motion } from 'framer-motion';
import { useTaskStore } from '@/lib/store';
import { ChartDisplay } from './ChartDisplay';

export function ResultsPanel() {
  const { result, status } = useTaskStore();

  if (status !== 'completed' || !result) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full max-w-3xl mx-auto mt-8 space-y-6"
    >
      {/* Success header */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-emerald-950/50 to-indigo-950/50 border-2 border-emerald-500/30"
      >
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-emerald-500/20">
          <motion.svg
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-5 h-5 text-emerald-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <motion.path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </motion.svg>
        </div>
        <div>
          <h2 className="font-semibold text-gray-100">Task Completed Successfully</h2>
          <p className="text-sm text-gray-400">
            {result.agents_results?.length || 0} agents processed your request
          </p>
        </div>
      </motion.div>

      {/* Key Metrics */}
      {result.key_metrics && Object.keys(result.key_metrics).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-4"
        >
          {Object.entries(result.key_metrics).map(([key, value], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="p-4 rounded-xl bg-[#1a1b26] border-2 border-[#2a2b3d] text-center"
            >
              <p className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                {value}
              </p>
              <p className="text-xs text-gray-500 mt-1 capitalize">
                {key.replace(/_/g, ' ')}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Chart */}
      {result.chart_data && result.chart_data.length > 0 && (
        <ChartDisplay data={result.chart_data} title="Financial Performance Overview" />
      )}

      {/* Executive Summary */}
      {result.summary && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-xl bg-[#1a1b26] border-2 border-[#2a2b3d]"
        >
          <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
            <span className="text-indigo-400">📋</span>
            Executive Summary
          </h3>
          <div className="prose prose-invert prose-sm max-w-none">
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
              {result.summary.split('\n').map((line, i) => {
                // Handle bold text
                if (line.startsWith('**') && line.endsWith('**')) {
                  return (
                    <p key={i} className="font-semibold text-gray-100 mt-4 mb-2">
                      {line.replace(/\*\*/g, '')}
                    </p>
                  );
                }
                // Handle bullet points
                if (line.startsWith('•') || line.startsWith('-')) {
                  return (
                    <p key={i} className="ml-4 text-gray-400 my-1">
                      {line}
                    </p>
                  );
                }
                // Handle numbered items
                if (/^\d\./.test(line)) {
                  return (
                    <p key={i} className="ml-4 text-gray-400 my-1">
                      {line}
                    </p>
                  );
                }
                // Regular text
                return line.trim() ? (
                  <p key={i} className="my-2">{line}</p>
                ) : null;
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* Findings */}
      {result.findings && result.findings.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-6 rounded-xl bg-[#1a1b26] border-2 border-[#2a2b3d]"
        >
          <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
            <span className="text-indigo-400">🔍</span>
            Key Findings
          </h3>
          <ul className="space-y-2">
            {result.findings.map((finding, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex items-start gap-3 text-gray-300"
              >
                <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-medium">
                  {index + 1}
                </span>
                <span>{finding}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.div>
  );
}

