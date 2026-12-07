# Frontwork

**Frontwork** is a local-first desktop design & frontend studio built with Electron, React 19, TypeScript, and Vite. It brings together a visual design canvas, Meta's **Astryx Design System**, multi-provider AI with animated multiplayer agent cursors, live local-app inspection with diff-gated JSX/Tailwind code patching, and an MCP server for coding agents like `t3code`.

---

## Key Capabilities (v0.1.0)

### 1. Obsidian Studio UI & Custom Frameless Chrome
- **True-black Obsidian Dark Mode** (default) + refined monochrome Light Mode with a 1-click topbar toggle.
- **Custom 32px Frameless Titlebar** (`frame: false` on Windows/Linux, `hiddenInset` on macOS) with quick menu triggers and custom Minimize / Maximize / Close controls.
- **Collapsible Sidebar Rail (`Ctrl+\`)** featuring a `+ New Canvas Project` button and live **Projects** quick-jump list with relative timestamps.
- **Global Command Palette (`Ctrl+K`)** for fuzzy search across views, workspace actions, Astryx themes, page templates, UI Kit components, and AI commands.

### 2. Visual Canvas Engine
- Multi-page documents with atomic local filesystem persistence (`userData/storage`) and crash-recovery snapshots.
- Frames with viewport presets, Auto-Layout (`flex-row` / `flex-col`, gap, padding, align, justify), 8-point resize handles, snap alignment guides, toggleable dot grid, and configurable snap-to-grid (`4px` / `8px` / `16px`).
- **Inline Text Editing:** Double-click any text or button layer on the canvas to edit inline.
- **Rich Layer Styling:** Color/Radius/Typography design tokens, CSS linear gradient fills, custom border width & color, shadows, opacity, and prototype click links + hover animations.
- **Pro Ergonomics:** Right-click obsidian **Context Menu**, **Layer Search**, `Ctrl+C`/`Ctrl+V` copy-paste, `Ctrl+D` duplicate, `Shift+1` Zoom-to-Fit, `[` / `]` layer reordering, `Shift+Click` multi-select + Align/Distribute, canvas review comments, and full Undo/Redo (`Ctrl+Z` / `Ctrl+Shift+Z`).

### 3. Meta Astryx Design System Integration (MIT)
- Powered by `@astryxdesign/core` and all **7 official Astryx themes** (`Neutral`, `Matcha`, `Butter`, `Chocolate`, `Stone`, `Gothic`, `Y2K`).
- **Live Canvas Rendering:** Astryx components (`Button`, `Badge`, `Banner`, `Card`, `TextInput`, `Switch`, `Avatar`, `Text`) render live inside the Canvas and Design Preview and re-theme instantly when switching Astryx themes.
- **4 Full-Section Page Templates:** Drop `SaaS Dashboard`, `Settings & Preferences`, `3-Tier Pricing`, or `Auth Sign-In` onto the canvas in 1 click.
- **Libraries & Tokens:** Built-in Frontwork UI Kit, Astryx component catalog, linked Color/Spacing/Radius/Typography tokens, and W3C `.tokens.json` import/export.

### 4. Multi-Provider AI Studio & Multiplayer Agent Cursors
- **BYOK Providers:** OpenRouter, OpenAI, and Anthropic Claude with editable Base URL & Model.
- **OS-Encrypted Key Vault:** API keys are encrypted via Electron `safeStorage` (Windows DPAPI / macOS Keychain / Linux Secret Service) — never stored in `localStorage` or project JSON.
- **4 AI Workflows:**
  1. **AI Canvas Generator (`Ctrl+J`):** Generate a new frame or **Refine current frame** in place with optional Astryx UI generation and prompt history.
  2. **AI Design Critique & Auto-Polish:** Score contrast/hierarchy/spacing in the Inspector `AI ✦` tab and apply fixes in 1 click.
  3. **AI Theme & Token Generator:** Generate cohesive Color & Radius palettes in Libraries.
  4. **AI Live Code Assistant:** Propose surgical JSX/Tailwind diffs on live local web apps, gated through `DiffReviewModal`.
- **Multiplayer AI Agent Cursors:** 4 specialist Figma-style agent cursors (`Layout`, `Typography`, `Interaction`, `Polish`) glide across the canvas as elements are built or polished, respecting `prefers-reduced-motion` and Settings.

### 5. Live Local App Editing, Code Export & MCP Server
- **Live Website Preview:** Run your local dev server (`npm run dev`, etc.), inspect elements inside a sandboxed `<webview>` (Desktop + Mobile split view, route bar, server console), and apply surgical Babel AST + `tailwind-merge` + `magic-string` patches through a unified **Diff Review Modal** with 1-click revert.
- **Multi-Format Export:** Export frames to **React + Tailwind**, **Astryx React (`@astryxdesign/core`)**, **Next.js App Router**, **HTML + CSS**, **SVG / 2x PNG Image**, **CSS Tokens**, **W3C `.tokens.json`**, or portable **`.frontwork.json`** (with project duplication & `.frontwork.json` import).
- **MCP Server (`out/main/mcp.js`):** Connect Frontwork directly to `t3code` or any stdio MCP client.

### 6. Categorized Pro Settings Suite
- 5 dedicated sections (**General**, **Canvas & Editor**, **AI & Agents**, **Export & Dev**, **Shortcuts & Data**) including UI Density (`Comfortable` / `Compact`), grid/zoom/autosave/frame/export defaults, searchable keyboard shortcuts, and JSON settings backup/restore.

---

## Development

```bash
npm install
npm run dev          # Launch Electron + Vite dev studio
npm run typecheck    # TypeScript verification
npm test             # Run Vitest suite
npm run build        # Build main, CommonJS preloads, MCP server & renderer
```

## Packaging

```bash
npm run package:win    # Windows NSIS installer (.exe)
npm run package:mac    # macOS (.dmg / .zip)
npm run package:linux  # Linux (.AppImage / .deb)
```
