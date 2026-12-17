import { USER_AUTHOR_ID } from '../../orchestrator/types';
import type { AgentConfig, AgentMessage, AgentRole, AgentStatus } from '../../orchestrator/types';

interface AgentPaneProps {
  readonly agent: AgentConfig;
  readonly messages: readonly AgentMessage[];
}

const roleBadge: Record<AgentRole, { label: string; className: string }> = {
  architect: { label: 'Architect', className: 'bg-violet-500/15 text-violet-300 ring-violet-500/40' },
  driver: { label: 'Driver', className: 'bg-sky-500/15 text-sky-300 ring-sky-500/40' },
  qa: { label: 'QA', className: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/40' },
  reviewer: { label: 'Reviewer', className: 'bg-amber-500/15 text-amber-300 ring-amber-500/40' },
};

const statusIndicator: Record<AgentStatus, { label: string; dotClass: string }> = {
  idle: { label: 'Idle', dotClass: 'bg-zinc-500' },
  running: { label: 'Running', dotClass: 'bg-emerald-400 animate-pulse' },
  paused: { label: 'Paused', dotClass: 'bg-amber-400' },
  waiting_for_user: { label: 'Waiting for you', dotClass: 'bg-rose-400 animate-pulse' },
};

export function AgentPane({ agent, messages }: AgentPaneProps) {
  const badge = roleBadge[agent.role];
  const status = statusIndicator[agent.status];

  return (
    <section className="flex h-full flex-col overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
      <header className="flex items-center justify-between gap-2 border-b border-zinc-800 px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <h2 className="truncate font-semibold">{agent.name}</h2>
          <span className={`rounded px-1.5 py-0.5 text-xs font-medium ring-1 ${badge.className}`}>{badge.label}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 text-xs text-zinc-400">
          <span className={`h-2 w-2 rounded-full ${status.dotClass}`} aria-hidden="true" />
          {status.label}
        </div>
      </header>

      <ol className="flex-1 space-y-2 overflow-y-auto p-3 text-sm">
        {messages.length === 0 ? (
          <li className="text-zinc-500 italic">No messages yet.</li>
        ) : (
          messages.map((message) => (
            <li
              key={message.id}
              className={`rounded-md px-3 py-2 ${
                message.agentId === USER_AUTHOR_ID ? 'bg-indigo-500/10 ring-1 ring-indigo-500/30' : 'bg-zinc-800'
              }`}
            >
              <div className="mb-1 flex justify-between text-xs text-zinc-500">
                <span>{message.agentId === USER_AUTHOR_ID ? 'You' : message.type}</span>
                <time dateTime={new Date(message.timestamp).toISOString()}>
                  {new Date(message.timestamp).toLocaleTimeString()}
                </time>
              </div>
              {message.type === 'code' ? (
                <pre className="overflow-x-auto font-mono text-xs whitespace-pre">{message.content}</pre>
              ) : (
                <p className="whitespace-pre-wrap">{message.content}</p>
              )}
            </li>
          ))
        )}
      </ol>
    </section>
  );
}
