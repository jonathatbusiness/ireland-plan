# AGENTS.md

## Token and execution efficiency

This project must be handled with strong attention to token usage and unnecessary command execution.

### General rules

- Read only the files strictly necessary for the current task.
- Do not scan the entire repository unless the task explicitly requires repository-wide understanding.
- Prefer targeted file inspection over broad searches.
- Do not repeatedly reopen files whose relevant contents are already known.
- Reuse previously gathered context whenever it is still valid.
- Avoid verbose explanations during implementation.
- Keep implementation notes and summaries concise.
- Do not restate the user's request unless necessary to resolve ambiguity.
- Do not generate speculative alternatives unless they are relevant to the requested task.
- Make the smallest coherent change that fully satisfies the request.
- Do not read files in `docs/` or other documentation directories unless the current task explicitly references them or their contents are strictly necessary to complete the task.
- Do not proactively inspect Markdown specification, planning, historical, transcript, or reference files merely to gather additional context.
- When documentation is required, read only the specific file and relevant section needed for the task.

### Searches

- Prefer narrow `rg`, `find`, or equivalent searches scoped to likely directories/files.
- Search for specific identifiers, imports, components, routes, or strings instead of dumping large directory trees.
- Avoid reading generated files, dependency folders, caches, and build output.
- Never inspect `node_modules`, `.next`, `dist`, `build`, or other generated directories unless explicitly required.

### Next.js commands

Next.js builds are comparatively expensive and should not be used as a default validation step.

- DO NOT run `npm run build` after ordinary edits.
- Run a production build only when it is strictly necessary to validate:
  - production-only behavior;
  - routing or rendering behavior that cannot reasonably be verified otherwise;
  - configuration changes that affect the build pipeline;
  - deployment-related failures;
  - an explicit user request to build;
  - a final validation where build correctness is materially important.

For routine implementation, prefer cheaper checks when available, such as:

```bash
npm run lint
```

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
