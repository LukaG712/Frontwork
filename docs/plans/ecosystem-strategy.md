# Frontwork Ecosystem Strategy

## Direction

Grow Frontwork into a local-first design-to-code workbench with a small, interoperable ecosystem around it. The ecosystem should help people discover, preview, reuse, create, and share interface building blocks, then carry that work into their own projects and tools. Keep Frontwork focused on visual design and code handoff rather than becoming an all-in-one hosted app platform or a general-purpose plugin runtime.

## Ecosystem map

| Part | Role | Boundary |
|---|---|---|
| Frontwork desktop app | Design and inspect interfaces, work with local React projects, and install or author kits. | Remains useful without an account or a hosted service. |
| Portable artifacts | `.frontwork.json`, `.frontwork-kit.json`, and design-token exports carry projects, reusable UI, and tokens between workflows. | Keep formats documented, versioned, and independent of a single provider. |
| Kit registry and showcase | Help people discover kits, see what they contain, and access them from the app or web. | Clearly show the source, license, compatibility, and version; keep the registry and showcase from drifting apart. |
| MCP and agent skill | Let compatible agents inspect and work with Frontwork through documented capabilities and workflows. | Keep the integration tool-agnostic; make state-changing actions explicit and preview file changes before applying them. |
| Libraries and external tools | Connect upstream UI libraries, agents, and optional developer tools to the user's existing workflow. | Integrate selectively when there is a clear in-app workflow; do not imply that every listed library is maintained by Frontwork. |
| Contributors and upstream projects | Provide reusable kits and components while preserving the original projects' ownership and terms. | Record provenance and follow licenses and attribution requirements; prefer using upstream projects over copying them. |

## Intended user journey

1. Discover a library or kit in Frontwork or the showcase.
2. Review its preview, source, license, version, and project compatibility before installing or importing it.
3. Adapt the design on the canvas or in the user's local codebase, with Frontwork's changes reviewable and reversible.
4. Use MCP or the agent skill to connect compatible tools to the same workflow without making one agent or model mandatory.
5. Export or share portable project, kit, or token artifacts so the work remains usable outside Frontwork.

## Principles

- **Local ownership:** Projects and credentials stay under the user's control. Do not make an account, hosted workspace, telemetry, or Frontwork-operated AI proxy a prerequisite for core use.
- **Interoperability before lock-in:** Prefer documented file formats, standard token exports, and open integration protocols over proprietary cloud-only paths.
- **Transparent reuse:** Display ownership, source links, license, compatibility, and relevant dependencies before a user adopts third-party content.
- **Explicit and constrained integrations:** Make installs and code changes visible and user-initiated. Do not run arbitrary kit or plugin code just because it appears in a registry.
- **Quality over catalog size:** Add integrations when they improve a real design-to-code workflow; avoid treating the number of listed libraries as a success measure.
- **Safe credentials:** Keep provider keys out of project files, kits, registry metadata, and logs; use the existing OS-protected secret handling for provider integrations.

## Staged priorities

### 1. Stabilize the ecosystem contracts

- Document the supported kit, project, and token formats, including compatibility expectations and versioning.
- Validate registry entries and kit packs before publication, including required metadata, asset references, and license/provenance information.
- Define the registry as the canonical source for kit metadata and make the showcase consume or derive from that source rather than maintaining a conflicting catalog.

**Ready when:** contributors can determine whether a kit is valid and compatible before publishing it, and catalog metadata has one documented source of truth.

### 2. Make contribution and discovery dependable

- Provide a kit-authoring guide, starter example, and submission checklist.
- Add automated checks for schema validity, metadata completeness, broken links, and licensing attribution.
- Keep previews and installation instructions consistent between the desktop app and showcase.

**Ready when:** a contributor can prepare a kit using the documented path and users can assess its contents and terms before adoption.

### 3. Grow the agent and tool bridge

- Treat MCP as the agent-neutral capability surface and keep its tools and safety expectations documented.
- Keep the Frontwork skill focused on setup and effective workflows, with compatibility guidance for supported agent clients.
- Evaluate external MCP agents and optional tools, including CLIProxyAPI, against concrete user workflows before committing to deeper integrations.

**Ready when:** a supported client can connect using documented setup, users understand what each tool can read or change, and changes remain reviewable.

### 4. Add selective project integrations

- Prioritize libraries and framework adapters that fit the existing canvas, kit, live-project, or export workflows.
- For each integration, document supported versions, install behavior, ownership, and what Frontwork does not support.
- Prefer kits, standard exports, and explicit CLI or MCP connections over a broad third-party plugin execution system.

**Ready when:** each new integration has a clear user benefit, a maintainable support boundary, and a working path from discovery to use in a project.

## Deliberately deferred

Do not make a hosted marketplace, user accounts, paid ecosystem features, cloud collaboration, remote code execution, or an unrestricted plugin runtime part of the near-term strategy. Revisit these only if user needs justify the operational, security, and privacy costs; they are not prerequisites for growing the local-first kit and integration ecosystem.

## Measures of progress

- Users can understand a kit's source, license, compatibility, and contents before installing it.
- Contributors can validate and share a kit through a documented, repeatable process.
- The desktop app and showcase present consistent catalog information.
- MCP and agent integrations remain optional, documented, and reviewable when they change user work.
- New integrations improve a demonstrated workflow instead of increasing the catalog count alone.

## Decisions to validate before implementation

- Whether the static GitHub-backed registry remains sufficient or user demand warrants a hosted catalog.
- Which external agents and optional developer tools merit maintained compatibility support.
- Which framework adapters have enough demand to justify ongoing testing and support.
- What submission and review process is appropriate if community contributions grow.