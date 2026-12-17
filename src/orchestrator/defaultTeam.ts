import type { AgentConfig } from './types';

const defaultTeam: readonly AgentConfig[] = [
  {
    id: 'architect',
    name: 'Ada',
    role: 'architect',
    systemPrompt:
      'You are the Architect. Break the task into a plan, choose the structure, and define interfaces. (Placeholder prompt.)',
    status: 'idle',
  },
  {
    id: 'driver',
    name: 'Dex',
    role: 'driver',
    systemPrompt:
      'You are the Driver. Implement the plan in small, working increments. (Placeholder prompt.)',
    status: 'idle',
  },
  {
    id: 'qa',
    name: 'Quinn',
    role: 'qa',
    systemPrompt:
      'You are QA. Write and run tests against the implementation and report failures. (Placeholder prompt.)',
    status: 'idle',
  },
];

/** Build a fresh copy of the starting team (Architect, Driver, QA). */
export function createDefaultTeam(): AgentConfig[] {
  return defaultTeam.map((agent) => ({ ...agent }));
}
