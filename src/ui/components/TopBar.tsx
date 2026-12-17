import { useState } from 'react';
import type { FormEvent } from 'react';

interface TopBarProps {
  readonly onStartSession: (task: string) => void;
}

const buttonClass =
  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40';

export function TopBar({ onStartSession }: TopBarProps) {
  const [task, setTask] = useState('');
  const canStart = task.trim() !== '';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canStart) return;
    onStartSession(task);
    setTask('');
  };

  return (
    <header className="flex items-center gap-4 border-b border-zinc-800 bg-zinc-900 px-4 py-3">
      <h1 className="shrink-0 text-lg font-semibold tracking-tight">Mini Dev Team</h1>

      <form className="flex min-w-0 flex-1 gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          value={task}
          onChange={(event) => setTask(event.target.value)}
          placeholder="Describe a task for the team…"
          aria-label="Task"
          className="min-w-0 flex-1 rounded-md border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-sm placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
        />
        <button type="submit" className={`${buttonClass} bg-indigo-600 hover:bg-indigo-500`} disabled={!canStart}>
          Start Session
        </button>
      </form>

      <button
        type="button"
        className={`${buttonClass} border border-zinc-700 hover:bg-zinc-800`}
        disabled
        title="Coming soon"
      >
        + Add Agent
      </button>
    </header>
  );
}
