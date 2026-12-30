# PROJECT CONTEXT & ARCHITECTURE DECISION RECORDS (ADR)

> **Repository:** SatohJiro Portfolio  
> **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Vitest  
> **Standard:** The APEX Master Framework & Anti-Slop Design Intelligence  

---

## 1. UBIQUITOUS LANGUAGE & DOMAIN TERMS
- **Case study:** One entry of `caseStudies` in `src/data/portfolio-content.ts`: context, what Anh did, result, and a system diagram.
- **System diagram:** `SystemDiagram.tsx`. Filled nodes are parts Anh worked on (`mine: true`); dashed nodes are systems they connect to.
- **Career bar:** The hero timeline, drawn to scale from role dates by `src/lib/career.ts`.
- **Skills matrix:** Technology by project (`stackMatrix`). A technology is listed only with a project as evidence.
- **Command Palette:** `Ctrl+K` / `⌘K` launcher (`CommandPalette.tsx` + `usePaletteCommands.ts`); filtering in `src/lib/os-commands.ts`.
- **Resume:** `/resume/` (English) and `/resume/vi/`, static HTML, printed to PDF from the browser. Same data as the homepage.
- **Interaction log:** Browser-only log shown in `PrivacyTelemetryDrawer.tsx`; nothing is sent anywhere.
- **Pixel Version RPG:** Alternate 8-bit retro gaming edition of the portfolio hosted at `pixel-portfolio-swart.vercel.app`, linked in the footer.
- **Content honesty rules (tested):** finished roles never read as current; no unverified metrics; no technology without evidence; no implied employment at a client or vendor; no project links to the bare GitHub profile.

---

## 2. THE 3 DESIGN DIALS & ANTI-SLOP SYSTEM
- `DESIGN_VARIANCE: 4/10` (Disciplined, clean, senior-engineer portfolio).
- `MOTION_INTENSITY: 5/10` (Micro-animations, smooth hover states, respects `prefers-reduced-motion`).
- `VISUAL_DENSITY: 6/10` (Comfortable breathing room, compact technical precision).
- **Palette:** Petrol ink on white (`#12272c` / `#ffffff`) or light on deep petrol (`#e7eff0` / `#0f1e22`), one petrol accent (`#136577` / `#83c5cb`). Tokens live in `globals.css`.
- **Type:** Be Vietnam Pro only, weights 400, 500 and 600.
- **Hero Viewport Discipline:** `min-h-[100dvh]`, 2-line title max, description strictly under 20 words, 4-item stack.
- **No eyebrows, numbered sections or monospace labels.** One page-load animation: the career bar.

---

## 3. ARCHITECTURE DECISION RECORDS (ADRs)

### ADR-001: Tailwind v4 Theme Font Binding
- **Decision:** The Next.js font variable `--font-vietnam` is bound to `--font-sans` with `@theme inline` in `globals.css`.
- **Rationale:** Ensures `font-sans` works natively without Tailwind v3 configuration files.

### ADR-002: Vitest Harness for Data & Logic Integrity
- **Decision:** Use Vitest 3 (`vitest@^3.0.0`) with `@vitejs/plugin-react` in `vitest.config.ts`.
- **Rationale:** Guarantees bi-directional multilingual sync (EN/VI), date consistency, and telemetry unit testing.

### ADR-003: Windows Execution Policy Safety
- **Decision:** Execute all npm/npx lifecycle scripts via `cmd.exe /c npm.cmd <command>`.
- **Rationale:** Bypasses PowerShell script execution restrictions on Windows developer environments.

### ADR-004: PWA Web App Manifest for Static Export
- **Decision:** Declare `src/app/manifest.ts` with `export const dynamic = "force-static"` and standard Android/Apple icon definitions.
- **Rationale:** Generates `/manifest.webmanifest` during `next build` compatible with `output: 'export'` on GitHub Pages.


### ADR-005: SatohOS Desktop Shell (Phase 1 UI refactor)
- **Decision:** Reframe the portfolio as a developer OS: `BootSequence` overlay, `MenuBar` (status/clock/lang/theme/⌘K), `HeroWindow` (rewritten hero in `DesktopWindow` chrome), `DesktopDock` (icon nav replacing desktop text navbar), and `CommandPalette` (⌘K fuzzy jump/actions). Legacy sections stay untouched below the desktop viewport; `Navbar` becomes mobile-only (`lg:hidden`).
- **Rationale:** Fixes the "one recipe ×7 sections" monotony while keeping i18n EN/VI parity, dark-first theming, static export, telemetry, and vitest coverage. Command filtering is pure (`src/lib/os-commands.ts`) and unit-tested; copy is centralized in `src/data/os-content.ts` with bilingual parity tests.
- **Dials for this phase:** `DESIGN_VARIANCE: 6/10`, `MOTION_INTENSITY: 6/10`, `VISUAL_DENSITY: 6/10`. Lila Rule kept: neutral wallpaper + single blue accent reserved for actions/focus.

### ADR-006: Editorial Layout Supersedes SatohOS Shell
- **Decision:** The SatohOS desktop shell (ADR-005) was replaced by the editorial / Linear-style layout (`src/components/editorial/*`). Only the command palette survived.
- **Rationale:** Recruiters scan content first; chrome like boot screens and docks delayed it.

### ADR-007: Build-time OG Image via Static Route Handler
- **Decision:** `src/app/og-image.png/route.tsx` returns an `ImageResponse` with `dynamic = "force-static"`, exported to `out/og-image.png`.
- **Rationale:** Keeps a stable `.png` URL (`siteConfig.ogImage`) with correct content type on GitHub Pages; the `opengraph-image` file convention emits a hashed URL instead.

### ADR-008: Case Studies with System Diagrams Supersede the Editorial Layout
- **Decision:** The numbered editorial chapters, project cards with stock cover art, project modal and resume modal were replaced by a hero career bar, inline case studies with system diagrams, and a skills matrix. `/resume` is the only resume view.
- **Rationale:** Hiring managers need scope and evidence, not decoration. Diagrams state which parts Anh worked on; the matrix ties every skill to a project.
