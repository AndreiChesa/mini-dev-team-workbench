import { Fragment } from 'react';
import { Group, Panel, Separator } from 'react-resizable-panels';
import { messagesForAgent } from '../../orchestrator/engine';
import type { WorkspaceState } from '../../orchestrator/types';
import { AgentPane } from './AgentPane';

interface AgentWorkspaceProps {
  readonly state: WorkspaceState;
}

/** One resizable pane per active agent, laid out side by side. */
export function AgentWorkspace({ state }: AgentWorkspaceProps) {
  return (
    <Group orientation="horizontal" className="h-full">
      {state.activeAgents.map((agent, index) => (
        <Fragment key={agent.id}>
          {index > 0 && (
            <Separator className="mx-1 w-1 rounded bg-zinc-800 transition-colors hover:bg-indigo-500 data-[separator=active]:bg-indigo-500" />
          )}
          <Panel id={agent.id} minSize={220}>
            <AgentPane agent={agent} messages={messagesForAgent(state, agent.id)} />
          </Panel>
        </Fragment>
      ))}
    </Group>
  );
}
