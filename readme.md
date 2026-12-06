# Frontwork

Frontwork is a desktop design workspace that brings visual design, live website previews, reusable UI libraries, and real-project editing together. It should let people move from an idea to a design and from that design to working code without losing the connection between them.

This document records the initial product direction and requirements. It is a starting point for discussion, not a finalized technical specification.

## Product vision

Designers and developers should be able to work on a shared visual canvas, explore multiple responsive layouts, reuse components and design systems, and connect their work to a real website or code repository when they are ready. Prototypes should be useful on their own, while code-backed designs should remain connected to the project they represent.

Frontwork takes inspiration from Figma's collaborative design canvas, Framer's visual website building, UI libraries and design systems, and [Onlook](https://github.com/onlook-dev/onlook)'s local-first, live-app and code-connected workflow. These products are references for capabilities, not a specification to copy.

## Who it is for

- Designers who want to create and iterate on interfaces visually.
- Front-end developers who want to work on actual projects rather than hand off static mockups.
- Product teams that need a shared place to explore, review, and reuse interface patterns.

These are initial assumptions; the first target user should be validated before the product scope is locked.

## Product principles

- **Design and code stay connected:** a live project preview should represent the real project, not a disconnected screenshot.
- **Start visually:** the canvas should be useful for exploration before a user connects a code repository.
- **Reuse instead of recreate:** components, tokens, assets, and UI libraries should be available across designs and projects.
- **User work stays under user control:** make project changes visible, reviewable, and reversible.
- **Local-first by default:** keep project files and private design work on the user's device unless they choose to use a remote service.
- **Grow in coherent steps:** deliver a useful end-to-end workflow before adding every advanced capability.

## Product scope

The long-term product combines these capability areas:

### Projects and workspaces

- Create a blank design project or open an existing web project.
- Organize multiple projects and design explorations.
- Keep project files, canvas documents, and their associated previews easy to find.

### Design canvas

- Provide a zoomable, pannable workspace for pages, artboards, website frames, and references.
- Support multiple pages and viewport sizes side by side.
- Show a layer or object list and make it practical to select, move, resize, group, and arrange content.
- Support common interface content such as text, images, shapes, and reusable components.
- Include undo and redo for design operations.

### Visual editor and prototyping

- Let users change layout, typography, color, spacing, sizing, and other visual properties through direct manipulation and inspector controls.
- Support responsive variants and previewing designs at different viewport sizes.
- Allow links or interactions between frames for presenting a simple user flow.
- Preserve a distinction between freeform prototype content and content connected to a real project.

### Live website preview and code-connected editing

- Run or connect to a user's web project and display its live output in canvas frames.
- Support comparing pages, routes, and viewport sizes.
- Let users select an element in the preview and make supported visual changes to the underlying project.
- Show which project files are affected and provide a reviewable change before applying it.
- Detect external changes and explain when the preview or design may be out of date.

### UI libraries and design systems

- Create, organize, and reuse components across projects.
- Support shared design tokens such as color, typography, spacing, and radii.
- Allow users to browse and preview a library before adding items to a design.
- Define an import and compatibility strategy for popular component libraries and design-system formats after the initial framework targets are chosen.

### Assets, sharing, and handoff

- Manage images, icons, fonts, and other design assets used in a project.
- Provide useful ways to hand off or export designs and prototypes.
- Make it clear which assets are embedded in a design and which are referenced from a project.

### Assisted design (later capability)

- Explore optional integrations with coding or design agents for generating variations, answering questions about selected elements, or proposing edits.
- Keep suggestions reviewable and require user approval before changing project files or running project commands.
- Do not make an AI provider, account, or cloud service a requirement for the core canvas and editor.

## Core user journeys

1. **Explore an idea:** create a blank project, add frames and interface elements, and compare visual directions on the canvas.
2. **Build a reusable system:** define shared styles and components, then use them in several pages or explorations.
3. **Connect a real website:** open a project, start or connect its preview, and inspect its pages in responsive frames.
4. **Make and review a change:** select a supported element, edit its visual properties, inspect the proposed project changes, and apply or discard them.
5. **Present or hand off work:** share a reviewable design or export an artifact in formats selected for the initial release.

## Delivery roadmap

The order below is a proposed sequence. It keeps all the requested capability areas in the destination while avoiding an attempt to build them all at once.

### 0. Product and technical discovery

- Confirm the first target users and the primary first-release workflow.
- Choose desktop operating systems to support and decide whether a web companion is in scope.
- Select the initial project formats, web frameworks, and UI library targets.
- Compare implementation options for the desktop shell, canvas, rendering, local storage, and project preview.
- Define the project's compatibility, licensing, privacy, and distribution requirements.

### 1. Workspace foundation

- Create the desktop app shell and a project home.
- Build the initial canvas with pages, frames, selection, movement, resizing, zoom, and pan.
- Add basic text, shape, and image elements plus a property inspector and layer list.
- Persist projects locally and provide reliable undo, redo, and recovery after an unexpected close.

### 2. Useful design and reusable components

- Add responsive frame presets, layout controls, and simple interactive prototypes.
- Add reusable components, styles, and design tokens.
- Establish asset management and the first import/export formats.

### 3. Live projects and safe code editing

- Open a supported local web project and show its running pages in canvas frames.
- Add viewport comparison and selection of supported elements in the live preview.
- Generate reviewable code changes, show a diff, and let the user apply or discard them.
- Add safeguards for project state, failed commands, and changes made outside Frontwork.

### 4. Broader ecosystem and collaboration

- Expand supported frameworks, component libraries, and design interchange formats based on user needs.
- Improve sharing, review, and team workflows.
- Evaluate optional agent integrations and other advanced creative workflows.

## Quality, privacy, and safety requirements

- **Project protection:** never silently overwrite or delete user project files. Show the affected files and changes, and provide a practical recovery path.
- **Explicit control:** ask before applying code edits, installing dependencies, or running commands that can change project state.
- **Local privacy:** disclose any data sent to third-party services; keep credentials out of project files, logs, and shared artifacts.
- **Reliability:** recover saved work after crashes and handle an unavailable or failed development server without losing the design.
- **Usability:** support keyboard navigation and common editing shortcuts; consider accessibility in the canvas, inspector, and dialogs.
- **Performance:** keep selection and common canvas interactions responsive with realistic projects; establish measurable targets during discovery.
- **Interoperability:** document supported project and library formats and make unsupported cases clear rather than silently degrading them.

## Open decisions before implementation

- Which operating systems must the first desktop release support?
- Who is the primary first-release user: designer, developer, or a mixed team?
- Should the first release prioritize standalone prototyping or editing a live project?
- Which web framework(s) and component library format should be supported first?
- Which design files and export formats are essential for the first release?
- Is collaboration required initially, or can projects remain local-first for the first milestone?
- Which, if any, AI or agent integrations are desired, and what permissions should they have?
- What project size and canvas scale should define performance targets?

## Initial success criteria

The first useful release should let a user create and save a design locally, arrange and edit several frames on a canvas, reuse basic components or styles, and reopen the project without losing work. The product should then extend this same workspace to live project previews and reviewable code edits, rather than making users start over in a separate tool.

## Initial desktop scaffold

The first implementation is a desktop application built with Electron, React, TypeScript, and Vite. The workspace includes Home, Canvas, Projects, Libraries, and Settings. Projects can be created, renamed, searched, opened, and deleted; each project has a separate canvas document. The canvas supports multiple draggable frames and draggable text, rectangle, and button layers, with a layer list, property inspector, zoom controls, and local autosave. Its design preview renders the selected frame at desktop, tablet, or mobile viewport widths and reflects inspector edits immediately. Website preview can launch a configurable command in a selected local project folder (default `npm run dev`) or connect to an already-running loopback server. Libraries include reusable component presets and color tokens, and selected canvas layers can be saved as components. Settings include the workspace name, light/dark/system appearance, and project-deletion confirmation.

Workspace records, preferences, library data, canvas documents, local preview addresses, and development commands are stored in the renderer's local storage on the device. The standalone design preview renders the canvas model and does not reflow its absolutely positioned layers. In Website preview, choose a local project folder and enter a development server command such as `npm run dev`, `pnpm dev`, or `yarn start`; explicitly confirm before launching it. Frontwork does not install dependencies or edit project files. Commands run in the selected folder with the current user's permissions, so only run commands from projects you trust. A visible stop control ends the launched process, and closing Frontwork also stops it. When loopback output is detected, Frontwork fills the local preview URL automatically; users can also enter an HTTP(S) address on `localhost`, `127.0.0.1`, or `::1` manually. Websites load in a sandboxed iframe, and their URL is stored per design project. Project folders are selected through a native dialog, and the renderer receives only narrow project/server actions rather than filesystem access.

From this directory, install dependencies and start the desktop app with:

```sh
npm install
npm run dev
```

Validate a production build and TypeScript types with:

```sh
npm run build
npm run typecheck
npm test
```

Automated interaction tests use Vitest, React Testing Library, and jsdom. They cover canvas layer editing, frame management, dragging, zoom, save/restore, project lifecycle, library insertion and color-token persistence, and workspace settings.

The interface uses system fonts and does not fetch assets or fonts from a remote service at runtime.
