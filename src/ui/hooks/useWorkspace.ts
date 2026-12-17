import { useCallback, useState } from 'react';
import { createInitialState, dispatchUserPrompt } from '../../orchestrator/engine';
import type { WorkspaceState } from '../../orchestrator/types';

export interface WorkspaceControls {
  readonly state: WorkspaceState;
  readonly startSession: (task: string) => void;
}

export function useWorkspace(): WorkspaceControls {
  const [state, setState] = useState<WorkspaceState>(() => createInitialState());

  const startSession = useCallback((task: string) => {
    const now = Date.now();
    setState((prev) => dispatchUserPrompt(prev, task, now));
  }, []);

  return { state, startSession };
}
