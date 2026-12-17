import { AgentWorkspace } from './components/AgentWorkspace';
import { TopBar } from './components/TopBar';
import { useWorkspace } from './hooks/useWorkspace';

export function App() {
  const { state, startSession } = useWorkspace();

  return (
    <div className="flex h-screen flex-col">
      <TopBar onStartSession={startSession} />
      <main className="min-h-0 flex-1 p-3">
        <AgentWorkspace state={state} />
      </main>
    </div>
  );
}
