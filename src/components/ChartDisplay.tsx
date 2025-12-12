'use client';

import { motion } from 'framer-motion';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
} from 'recharts';
import type { ChartDataPoint } from '@/lib/types';

interface ChartDisplayProps {
  data: ChartDataPoint[];
  title?: string;
}

export function ChartDisplay({ data, title = 'Financial Performance' }: ChartDisplayProps) {
  if (!data || data.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6 rounded-xl bg-[#1a1b26] border-2 border-[#2a2b3d]"
    >
      <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
        <span className="text-indigo-400">📊</span>
        {title}
      </h3>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2b3d" />
            
            <XAxis 
              dataKey="quarter" 
              stroke="#6b7280"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            
            <YAxis 
              yAxisId="left"
              stroke="#6b7280"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              label={{ 
                value: 'Revenue ($M)', 
                angle: -90, 
                position: 'insideLeft',
                style: { fill: '#9ca3af', fontSize: 12 }
              }}
            />
            
            <YAxis 
              yAxisId="right" 
              orientation="right"
              stroke="#6b7280"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              label={{ 
                value: 'Growth (%)', 
                angle: 90, 
                position: 'insideRight',
                style: { fill: '#9ca3af', fontSize: 12 }
              }}
            />
            
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1b26',
                border: '1px solid #2a2b3d',
                borderRadius: '8px',
                color: '#e5e7eb',
              }}
              labelStyle={{ color: '#9ca3af' }}
            />
            
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => <span style={{ color: '#9ca3af' }}>{value}</span>}
            />
            
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="revenue"
              name="Revenue ($M)"
              fill="url(#revenueGradient)"
              stroke="#6366f1"
              strokeWidth={2}
            />
            
            <Bar 
              yAxisId="right"
              dataKey="growth" 
              name="Growth (%)"
              fill="#10b981"
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
            
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="margin"
              name="Margin (%)"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#f59e0b' }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Legend explanation */}
      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-indigo-500" />
          <span className="text-gray-400">Revenue (Area)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-emerald-500" />
          <span className="text-gray-400">Growth (Bars)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-amber-500" />
          <span className="text-gray-400">Margin (Line)</span>
        </div>
      </div>
    </motion.div>
  );
}

