/**
 * Core domain types for the multi-agent workbench.
 *
 * Everything under `src/orchestrator/` is pure TypeScript: no React, no DOM,
 * no network. It must never import from `src/ui/`.
 */

export type AgentId = string;
export type MessageId = string;

export type AgentRole = 'architect' | 'driver' | 'qa' | 'reviewer';

export type AgentStatus = 'idle' | 'running' | 'paused' | 'waiting_for_user';

export interface AgentConfig {
  readonly id: AgentId;
  readonly name: string;
  readonly role: AgentRole;
  readonly systemPrompt: string;
  readonly status: AgentStatus;
}

export type AgentMessageType = 'thought' | 'code' | 'critique' | 'user_interrupt';

/** Author id used for messages typed by the human operator. */
export const USER_AUTHOR_ID = 'user';
export type MessageAuthorId = AgentId | typeof USER_AUTHOR_ID;

export interface AgentMessage {
  readonly id: MessageId;
  /** The agent that produced the message, or `USER_AUTHOR_ID` for human input. */
  readonly agentId: MessageAuthorId;
  /** Unix epoch milliseconds. */
  readonly timestamp: number;
  readonly type: AgentMessageType;
  readonly content: string;
}

export interface WorkspaceState {
  readonly activeAgents: readonly AgentConfig[];
  /** Single chronological log shared by all agents and the user. */
  readonly messages: readonly AgentMessage[];
  readonly isRunning: boolean;
}

/**
 * Pluggable backend that will drive agent output. Only a local deterministic
 * mock implementation is planned; real LLM providers are out of scope for now.
 * Not used yet: declared so the orchestrator can be built against it.
 */
export interface AgentProvider {
  readonly id: string;
  generate(agent: AgentConfig, history: readonly AgentMessage[]): AsyncIterable<string>;
}
