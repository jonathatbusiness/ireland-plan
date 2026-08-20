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
