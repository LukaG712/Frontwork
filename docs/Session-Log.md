# Session Log

An append-only handoff for work on this repository. Add the newest entry at the top after each project change; note what changed, how it was checked, and what remains. This log records work history; project plans and options remain the sources of truth for current decisions.

## 2026-12-06 — Milestone 2: Design system, auto-layout, prototyping, and React + Tailwind export

### Changes

- Extended `src/shared/schema.ts` with responsive frame presets, Flexbox auto-layout (`flex-row`, `flex-col`, `gap`, `padding`, `alignItems`, `justifyContent`), typography (`fontSize`, `fontWeight`, `textAlign`), border radius, shadows, scale tokens (`spacingTokens`, `radiusTokens`), linked token IDs, component instance links, and prototype click links (`linkFrameId`).
- Added deterministic React + Tailwind JSX and Tailwind v4 `@theme` CSS token exporter (`src/shared/exportReactTailwind.ts` + tests) and the interactive `ExportModal` (`src/renderer/src/canvas/ExportModal.tsx`).
- Upgraded `InspectorPanel.tsx`, `CanvasEditor.tsx`, `WorkspaceViews.tsx`, `workspace.ts`, and `App.tsx` with live token propagation (editable color swatches), linked component detach, auto-layout preview reflow, and clickable prototype navigation in Design Preview.

### Verification

- `npm run typecheck`, `npm test`, and `npm run build` executed and verified green.

### Handoff

- Next up per the build plan: Milestone 3 (side-by-side live React + Vite + Tailwind frames, `<webview>` element selection, Babel + Tailwind AST code patcher, diff review modal, and external file watcher).

## 2026-12-06 — Milestone 1: File-backed storage, canvas engine upgrades, and Windows packaging

### Changes

- Added shared v2 schemas with v1→v2 canvas migration (`src/shared/schema.ts`) and atomic filesystem storage (`src/main/storage.ts`) with crash recovery snapshots, scoped image asset imports, and `frontwork-asset://` protocol handling.
- Modularized the canvas editor (`src/renderer/src/canvas/history.ts`, `geometry.ts`, `LayersPanel.tsx`, `InspectorPanel.tsx`) and upgraded `CanvasEditor.tsx` with undo/redo, multi-page support, 8-point resize handles, alignment snap guides, space/middle-mouse pan, `Ctrl+Wheel` zoom, keyboard shortcuts, layer visibility/lock/z-order, and image layers.
- Added Windows packaging configuration (`electron-builder.yml`, `package:win` script) and a Windows GitHub Actions CI workflow (`.github/workflows/ci.yml`).

### Verification

- `npm run typecheck`: passed with 0 errors.
- `npm test`: 5 test files, 24/24 tests passed (including new `storage.test.ts`, `history.test.ts`, and Milestone 1 `CanvasEditor.test.tsx` tests).
- `npm run build`: main, preload, and renderer Electron bundles built cleanly.

### Handoff

- Ready for manual verification on Windows (`npm run package:win`) and pushing/PRing `milestone-1-foundation`.
- Next up per the build plan: Milestone 2 (Flex layout, typography/border/shadow properties, linked tokens & components, prototype links, and React + Tailwind export).

## 2026-12-06 — Start repository session log

### Changes

- Added an append-only handoff for project changes.

### Verification

- Reviewed the entry structure; automated tests were not applicable to this documentation-only change.

### Handoff

- Add new entries at the top after project changes, noting what changed, how it was checked, and what remains.