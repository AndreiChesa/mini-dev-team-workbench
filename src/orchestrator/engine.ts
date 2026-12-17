import { createDefaultTeam } from './defaultTeam';
import { USER_AUTHOR_ID } from './types';
import type { AgentConfig, AgentId, AgentMessage, WorkspaceState } from './types';

/** Create a workspace with the given team (defaults to the seed team) and an empty log. */
export function createInitialState(agents: readonly AgentConfig[] = createDefaultTeam()): WorkspaceState {
  return {
    activeAgents: [...agents],
    messages: [],
    isRunning: false,
  };
}

/**
 * Record a user prompt in the shared message log.
 *
 * Stub: it does not start agents or change their status yet; the orchestration
 * loop will hook in here later. Blank prompts are ignored. Returns a new
 * state; the input is never mutated.
 */
export function dispatchUserPrompt(
  state: WorkspaceState,
  prompt: string,
  now: number = Date.now(),
): WorkspaceState {
  const content = prompt.trim();
  if (content === '') return state;

  const message: AgentMessage = {
    id: `msg-${state.messages.length + 1}`,
    agentId: USER_AUTHOR_ID,
    timestamp: now,
    type: 'user_interrupt',
    content,
  };

  return { ...state, messages: [...state.messages, message] };
}

/** Messages shown in an agent's pane: its own output plus everything the user sent. */
export function messagesForAgent(state: WorkspaceState, agentId: AgentId): AgentMessage[] {
  return state.messages.filter((m) => m.agentId === agentId || m.agentId === USER_AUTHOR_ID);
}
