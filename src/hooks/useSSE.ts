'use client';

import { useCallback, useRef } from 'react';
import { useTaskStore } from '@/lib/store';
import type { 
  Agent, 
  PlanningCompleteEvent, 
  AgentStartEvent, 
  AgentProgressEvent, 
  AgentCompleteEvent,
  AgentFailedEvent,
  TaskCompleteEvent 
} from '@/lib/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export function useSSE() {
  const eventSourceRef = useRef<EventSource | null>(null);
  
  const {
    startTask,
    setAgents,
    updateAgent,
    setResult,
    setError,
  } = useTaskStore();

  const runTask = useCallback(async (query: string) => {
    // Close any existing connection
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    // Start task state
    startTask();

    try {
      // Create POST request with fetch to get SSE stream
      const response = await fetch(`${API_BASE_URL}/api/tasks/run`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response body');
      }

      let buffer = '';

      // Read the stream
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) {
          break;
        }

        buffer += decoder.decode(value, { stream: true });
        
        // Process complete events from buffer
        const lines = buffer.split('\n');
        buffer = lines.pop() || ''; // Keep incomplete line in buffer

        let currentEvent = '';
        let currentData = '';

        for (const line of lines) {
          if (line.startsWith('event: ')) {
            currentEvent = line.slice(7);
          } else if (line.startsWith('data: ')) {
            currentData = line.slice(6);
            
            if (currentEvent && currentData) {
              try {
                const data = JSON.parse(currentData);
                handleSSEEvent(currentEvent, data);
              } catch (e) {
                console.error('Failed to parse SSE data:', e);
              }
              currentEvent = '';
              currentData = '';
            }
          }
        }
      }
    } catch (error) {
      console.error('SSE Error:', error);
      setError(error instanceof Error ? error.message : 'Unknown error occurred');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startTask, setAgents, updateAgent, setResult, setError]);

  const handleSSEEvent = useCallback((event: string, data: Record<string, unknown>) => {
    console.log('SSE Event:', event, data);

    switch (event) {
      case 'planning_start':
        // Already in planning state from startTask()
        break;

      case 'planning_complete': {
        const planData = data as unknown as PlanningCompleteEvent;
        setAgents(planData.agents);
        break;
      }

      case 'agent_start': {
        const agentData = data as unknown as AgentStartEvent;
        updateAgent(agentData.agent_id, {
          status: 'running',
          message: 'Starting...',
        });
        break;
      }

      case 'agent_progress': {
        const progressData = data as unknown as AgentProgressEvent;
        updateAgent(progressData.agent_id, {
          progress: progressData.progress,
          message: progressData.message,
        });
        break;
      }

      case 'agent_complete': {
        const completeData = data as unknown as AgentCompleteEvent;
        updateAgent(completeData.agent_id, {
          status: 'completed',
          progress: 100,
          message: 'Completed successfully',
          result: completeData.result,
        });
        break;
      }

      case 'agent_failed': {
        const failedData = data as unknown as AgentFailedEvent;
        updateAgent(failedData.agent_id, {
          status: 'failed',
          message: failedData.error,
          error: failedData.error,
        });
        break;
      }

      case 'task_complete': {
        const resultData = data as unknown as TaskCompleteEvent;
        setResult(resultData);
        break;
      }

      case 'agent_retry_start': {
        const retryData = data as unknown as AgentStartEvent;
        updateAgent(retryData.agent_id, {
          status: 'running',
          progress: 0,
          message: 'Retrying...',
          error: undefined,
        });
        break;
      }

      default:
        console.log('Unknown event:', event);
    }
  }, [setAgents, updateAgent, setResult]);

  const retryAgent = useCallback(async (taskId: string, agentType: string, agentId: string) => {
    try {
      updateAgent(agentId, {
        status: 'running',
        progress: 0,
        message: 'Retrying...',
        error: undefined,
      });

      const response = await fetch(`${API_BASE_URL}/api/tasks/${taskId}/retry/${agentType}`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response body');
      }

      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        let currentEvent = '';
        let currentData = '';

        for (const line of lines) {
          if (line.startsWith('event: ')) {
            currentEvent = line.slice(7);
          } else if (line.startsWith('data: ')) {
            currentData = line.slice(6);
            
            if (currentEvent && currentData) {
              try {
                const data = JSON.parse(currentData);
                handleSSEEvent(currentEvent, data);
              } catch (e) {
                console.error('Failed to parse SSE data:', e);
              }
              currentEvent = '';
              currentData = '';
            }
          }
        }
      }
    } catch (error) {
      console.error('Retry Error:', error);
      updateAgent(agentId, {
        status: 'failed',
        error: error instanceof Error ? error.message : 'Retry failed',
      });
    }
  }, [updateAgent, handleSSEEvent]);

  const close = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }
  }, []);

  return {
    runTask,
    retryAgent,
    close,
  };
}

