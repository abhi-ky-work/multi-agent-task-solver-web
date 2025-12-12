// Agent and Task Types

export type AgentStatus = 'pending' | 'running' | 'completed' | 'failed';

export type AgentType = 
  | 'planner' 
  | 'research' 
  | 'data_cleaning' 
  | 'summary' 
  | 'chart' 
  | 'aggregator';

export interface Agent {
  agent_id: string;
  agent_type: AgentType;
  agent_name: string;
  status: AgentStatus;
  progress: number;
  message: string;
  result?: Record<string, unknown>;
  error?: string;
  order?: number;
}

export interface ChartDataPoint {
  quarter: string;
  revenue: number;
  growth: number;
  margin: number;
}

export interface ChartConfig {
  type: string;
  primary_metric: string;
  secondary_metrics: string[];
  x_axis: string;
}

export interface TaskResult {
  task_id: string;
  success: boolean;
  query: string;
  summary: string;
  key_metrics?: Record<string, string>;
  chart_data?: ChartDataPoint[];
  chart_config?: ChartConfig;
  findings?: string[];
  agents_results: Agent[];
}

export interface TaskState {
  // Task state
  taskId: string | null;
  query: string;
  status: 'idle' | 'planning' | 'running' | 'completed' | 'error';
  
  // Agents
  agents: Agent[];
  
  // Results
  result: TaskResult | null;
  error: string | null;
  
  // Actions
  setQuery: (query: string) => void;
  startTask: () => void;
  setPlanning: () => void;
  setAgents: (agents: Agent[]) => void;
  updateAgent: (agentId: string, updates: Partial<Agent>) => void;
  setResult: (result: TaskResult) => void;
  setError: (error: string) => void;
  reset: () => void;
  retryAgent: (agentId: string) => void;
}

// SSE Event Types
export interface SSEEvent {
  event: string;
  data: Record<string, unknown>;
}

export interface PlanningStartEvent {
  task_id: string;
  message: string;
}

export interface PlanningCompleteEvent {
  task_id: string;
  agents: Agent[];
  message: string;
}

export interface AgentStartEvent {
  task_id: string;
  agent_id: string;
  agent_type: AgentType;
  agent_name: string;
  status: AgentStatus;
}

export interface AgentProgressEvent {
  task_id: string;
  agent_id: string;
  progress: number;
  message: string;
}

export interface AgentCompleteEvent {
  task_id: string;
  agent_id: string;
  agent_type: AgentType;
  agent_name: string;
  status: AgentStatus;
  result: Record<string, unknown>;
}

export interface AgentFailedEvent {
  task_id: string;
  agent_id: string;
  agent_type: AgentType;
  agent_name: string;
  status: AgentStatus;
  error: string;
}

export interface TaskCompleteEvent extends TaskResult {}

