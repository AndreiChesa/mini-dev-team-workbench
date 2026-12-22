# Mini Dev Team Workbench

A localhost, desktop-style workbench: a UI and orchestration scaffold. It is **UI and
orchestration only**. It contains no AI agents and makes no LLM calls.

Built with Vite, React, TypeScript (strict), Tailwind CSS, `react-resizable-panels` and Vitest.

## Direction

The project will not use AI agents. The work is done by three parts:

- **Scripted workers**: deterministic, hand-written task runners. Each worker does one
  defined job and produces an explicit result. No model is involved.
- **Suspendable scheduler**: runs and orders worker jobs, and can pause, resume and
  suspend work in progress.
- **Patch and rollback core**: applies changes as discrete patches and can revert them
  to a previous state.

The React UI shows panes for these workers and the scheduler, and lets the human start,
pause, resume or roll back work. The orchestration code stays separate from the UI.

> **Status:** initial scaffold. The current code still uses the "agent" naming from the
> first draft (`AgentRole`, `AgentProvider`, `AgentPane`). These will be renamed to
> worker terminology as the scripted workers are added. The scheduler and the
> patch/rollback core are not implemented yet.

## Getting started

```bash
npm install
npm run dev        # start the dev server
npm test           # run the Vitest suite once
npm run build      # type-check and build for production
```

## Layout

```
src/
  orchestrator/          Pure TS logic (no React/DOM; never imports from ui/)
    types.ts             Role, config, message and workspace state types
    defaultTeam.ts       Seed worker definitions (to be replaced)
    engine.ts            createInitialState, dispatchUserPrompt (stub), messagesForAgent
  ui/                    React shell
    App.tsx
    hooks/useWorkspace.ts
    components/          TopBar, AgentWorkspace (resizable panes), AgentPane
  tests/                 Vitest specs
```

## Planned modules

- `scheduler/`: suspendable job scheduler (queue, pause, resume, suspend)
- `workers/`: scripted, deterministic task workers
- `patch/`: patch model, apply, and rollback history
