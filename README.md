# Mini Dev Team Workbench

A localhost, desktop-style workbench for running a small team of AI agents (Architect,
Driver/Coder, QA/Tester, Reviewer) side by side in resizable panes, with the human able
to pause, redirect or approve their work.

Built with Vite, React, TypeScript (strict), Tailwind CSS, `react-resizable-panels` and Vitest.

> **Status:** initial scaffold. No real LLM calls or API keys: agent execution will go
> through a pluggable `AgentProvider` interface backed by a local deterministic mock.
> The orchestration loop, streaming simulator, shared virtual filesystem and
> human-in-the-loop interruptions arrive in later milestones.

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
    types.ts             AgentRole, AgentConfig, AgentMessage, WorkspaceState, AgentProvider
    defaultTeam.ts       Seed team: Architect, Driver, QA
    engine.ts            createInitialState, dispatchUserPrompt (stub), messagesForAgent
  ui/                    React shell
    App.tsx
    hooks/useWorkspace.ts
    components/          TopBar, AgentWorkspace (resizable panes), AgentPane
  tests/                 Vitest specs
```
