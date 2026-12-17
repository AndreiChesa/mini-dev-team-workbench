import { describe, expect, it } from 'vitest';
import { createInitialState, dispatchUserPrompt } from '../orchestrator/engine';
import { USER_AUTHOR_ID } from '../orchestrator/types';

describe('orchestrator engine', () => {
  it('starts with the seed team and logs a dispatched user prompt', () => {
    const initial = createInitialState();
    expect(initial.activeAgents.map((a) => a.role)).toEqual(['architect', 'driver', 'qa']);
    expect(initial.messages).toHaveLength(0);
    expect(initial.isRunning).toBe(false);

    const next = dispatchUserPrompt(initial, '  Build a todo app  ', 1_000);

    expect(next.messages).toEqual([
      { id: 'msg-1', agentId: USER_AUTHOR_ID, timestamp: 1_000, type: 'user_interrupt', content: 'Build a todo app' },
    ]);
    expect(initial.messages).toHaveLength(0);
  });
});
