import { create } from 'zustand';
import type { TaskState, Agent, TaskResult } from './types';

const initialState = {
  taskId: null,
  query: '',
  status: 'idle' as const,
  agents: [],
  result: null,
  error: null,
};

export const useTaskStore = create<TaskState>((set) => ({
  ...initialState,

  setQuery: (query: string) => set({ query }),

  startTask: () => set({ 
    status: 'planning',
    agents: [],
    result: null,
    error: null,
  }),

  setPlanning: () => set({ status: 'planning' }),

  setAgents: (agents: Agent[]) => set({ 
    agents,
    status: 'running',
  }),

  updateAgent: (agentId: string, updates: Partial<Agent>) => set((state) => ({
    agents: state.agents.map((agent) =>
      agent.agent_id === agentId
        ? { ...agent, ...updates }
        : agent
    ),
  })),

  setResult: (result: TaskResult) => set({ 
    result,
    status: 'completed',
    agents: result.agents_results,
  }),

  setError: (error: string) => set({ 
    error,
    status: 'error',
  }),

  reset: () => set(initialState),

  retryAgent: (agentId: string) => set((state) => ({
    agents: state.agents.map((agent) =>
      agent.agent_id === agentId
        ? { ...agent, status: 'running', progress: 0, error: undefined, message: 'Retrying...' }
        : agent
    ),
  })),
}));

