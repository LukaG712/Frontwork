# Frontwork

Frontwork is a local-first desktop design workspace that brings visual design, live website previews, reusable UI libraries, and reviewable code-connected editing together. It lets designers and developers move from an idea to a design and from that design to working code without losing the connection between them.

Frontwork takes inspiration from **Figma's** collaborative design canvas, **Framer's** visual website building, **UI libraries and design systems**, and **[Onlook's](https://github.com/onlook-dev/onlook)** local-first, live-app and code-connected workflow.

---

## Implemented Capabilities (v0.5.0)

### 1. Workspace & Local-First Storage
- **Desktop app** built with Electron, React 19, TypeScript, and Vite (`Home`, `Canvas`, `Projects`, `Libraries`, `Settings`).
- **Atomic filesystem persistence** under Electron's `userData` directory (`%APPDATA%\Frontwork\storage` on Windows, `~/Library/Application Support/frontwork/storage` on macOS, `~/.config/frontwork/storage` on Linux) with one-time automatic migration from legacy `localStorage`.
- **Crash recovery snapshots** with a restore/dismiss recovery banner on reopen.
- **Scoped image assets** imported via native file dialogs and served read-only over `frontwork-asset://` with strict path-traversal guards.

### 2. Design Canvas (Figma-Inspired)
- **Multi-page, multi-frame canvas** with smooth zoom (`Ctrl+Wheel`, `Ctrl+0`, toolbar controls) and pan (Spacebar+drag or middle-mouse drag).
- **Direct manipulation:** draggable frames and layers (`text`, `rectangle`, `button`, `image`), 8-point resize handles (`Shift` aspect-ratio lock), and alignment snap guides.
- **Multi-select & alignment:** `Shift+click` multiple elements to reveal the **Align & Distribute** toolbar (left/center/right, top/middle/bottom, horizontal/vertical distribution).
- **Layer management:** visibility toggle, lock toggle, z-order controls, keyboard shortcuts (`Ctrl+Z` / `Ctrl+Shift+Z` / `Ctrl+Y` 100-step undo/redo, `Ctrl+D` duplicate, Arrow / `Shift+Arrow` nudge, `Delete`/`Backspace`).
- **Canvas review comments:** drop numbered comment pins onto any frame with resolve/reopen/delete popovers persisted in the project document.

### 3. Visual Website Building & Export (Framer-Inspired)
- **Responsive layout:** viewport presets (`Desktop 1440×900`, `Laptop 1280×800`, `Tablet 768×1024`, `Mobile 390×844`) and Flexbox auto-layout (`Freeform`, `Auto-layout Vertical`, `Auto-layout Horizontal`, gap, padding, align, justify) that reflows live across Design Preview widths.
- **Visual styling & interactions:** typography controls, border radius, shadows, opacity, interactive **Hover Effects** (`lift`, `glow`, `fade`), and clickable frame-to-frame prototype links in Design Preview.
- **Multi-stack export modal:** export any frame or design system to:
  - **React + Tailwind CSS** (`.tsx`)
  - **Next.js App Router** (`.tsx`, `'use client'` aware)
  - **Standalone HTML + CSS** (`.html`)
  - **Tailwind v4 `@theme` CSS Tokens** (`tokens.css`)
  - **W3C Design Tokens (DTCG)** (`design.tokens.json`)
  - **Portable Frontwork JSON** (`.frontwork.json`)

### 4. UI Libraries & Design Systems
- **Frontwork UI Kit:** 16 built-in, categorized primitives across **Buttons**, **Inputs**, **Cards**, **Navigation**, **Feedback**, and **Typography** with category filter pills and one-click canvas insertion.
- **Custom components:** save any selected canvas layer as a reusable component, insert linked instances, or detach instances in the inspector.
- **Design tokens:** live-editable **Color tokens** (updates propagate automatically to all bound layers), **Spacing** and **Radius** scale tokens, **Typography tokens** (`Display`, `Heading`, `Body`, `Caption`), and **W3C `.tokens.json` import/export**.

### 5. Live Projects & Safe Code Editing (Onlook-Inspired)
- **Local dev server management:** choose a local React + Vite + Tailwind project folder via native dialog, configure the dev command (default `npm run dev`), explicitly confirm before launching, stream stdout/stderr in a collapsible 500-line **Server Console**, and terminate the process tree cleanly on stop or app exit (including `taskkill /T /F` on Windows).
- **Side-by-side live preview:** compare **Single** or **Desktop + Mobile (390px)** viewports with a live route bar (`/`, `/about`, etc.) and loopback-only security enforcement (`localhost`, `127.0.0.1`, `::1`).
- **Live Element Inspector:** toggle **Select element** in Website Preview to click any element in the running app (via loopback-only `<webview>` preload using `data-fw-oid` or React Fiber `_debugSource`), view the surrounding JSX source lines, edit Tailwind classes or static text, and stage a diff.
- **Reviewable AST patching & safety:** surgical Babel AST + `magic-string` + `tailwind-merge` edits preserve comments and formatting and safely refuse dynamic JSX expressions. All edits are staged in **Review Diff** (`DiffReviewModal`), checked with SHA-256 hashes against external edits (with a `src/` file watcher), applied atomically only on explicit confirmation, and reversible via **Revert last apply**.

### 6. MCP Server for `t3code` & Coding Agents
Frontwork includes a local stdio **Model Context Protocol (MCP)** server (`out/main/mcp.js`) so you can connect Frontwork directly to `t3code` or any MCP client.

Build the app once (`npm run build`), then add this to your `t3code` / MCP client config (also available to copy in **Settings → MCP Server**):

```json
{
  "mcpServers": {
    "frontwork": {
      "command": "node",
      "args": ["<path-to-frontwork>/out/main/mcp.js"]
    }
  }
}
```

**Exposed MCP tools:**
- `list_projects` — list local Frontwork design projects
- `get_project_canvas` — read a project's multi-page canvas document
- `list_libraries` — list saved components, built-in UI Kit primitives, and design tokens
- `add_canvas_element` — insert a UI Kit component or custom element onto a project canvas
- `export_frame_code` — export a frame to `react-tailwind`, `nextjs`, `html-css`, `tokens-css`, or `w3c-tokens`
- `patch_jsx_element` — preview (or apply with `apply: true`) a surgical Tailwind/text AST patch with unified diff

**Exposed MCP resources:** `frontwork://workspace` and `frontwork://libraries`.

### 7. Optional Assisted Design
- Strictly opt-in and **off by default** in **Settings**.
- Supports local or BYOK OpenAI-compatible endpoints (e.g. Ollama at `http://localhost:11434/v1`) with strict proposal validation (`assistantProposals.ts`) so any proposed edits pass through the same Diff Review approval gate. No account or cloud service is ever required.

---

## Development & Verification

Install dependencies and run the desktop app locally:

```sh
npm ci
npm run dev
```

Validate TypeScript types, unit/interaction tests (Vitest + React Testing Library), production Electron + MCP bundles, and Playwright Electron E2E smoke test:

```sh
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Run the MCP server directly over stdio:

```sh
npm run mcp
```

---

## Packaging & Releases

Build installers locally for your platform:

```sh
npm run package:win    # Windows NSIS setup + portable .exe (x64)
npm run package:mac    # macOS .dmg + .zip (arm64 + x64)
npm run package:linux  # Linux .AppImage + .deb (x64)
```

- **CI (`.github/workflows/ci.yml`):** runs `typecheck`, `test`, and `build` across `windows-latest`, `macos-latest`, and `ubuntu-latest` on every PR and push to `main`.
- **Releases (`.github/workflows/release.yml`):** pushing a `v*` tag automatically packages Windows, macOS, and Linux installers and publishes them to GitHub Releases.

---

## Privacy & Safety Principles

- **Local-first by default:** workspace data, canvas documents, libraries, and preferences stay on your device; the UI uses system fonts and makes no outbound requests at runtime.
- **No silent file overwrites:** Frontwork never edits project files or runs commands without explicit user confirmation, detects external file edits before applying, and supports one-click revert.
- **Scoped boundaries:** project folders and images are chosen via native OS dialogs, embedded previews are restricted to loopback origins, and the renderer stays sandboxed with `contextIsolation: true` and `nodeIntegration: false`.
