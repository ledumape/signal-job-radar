# Portfolio Leonardo Penna Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish a responsive portfolio that presents Leonardo Penna and links to the Signal job agent and Color Cycle Amazfit Bip 6 projects.

**Architecture:** Create an isolated portfolio site at `D:\PORTIFOLHO\portfolio`, keeping the existing Signal application and the Zepp OS watch project unchanged. The portfolio will be a single, content-led experience with project cards fed by typed local data and accessible client-side navigation/animation behavior.

**Tech Stack:** React, TypeScript, Vite/Cloudflare-compatible Sites runtime, CSS, Vitest, GitHub, Sites hosting.

## Global Constraints

- Preserve `D:\PORTIFOLHO` Signal source and `D:\projeto relogio` source without moving or overwriting them.
- Do not expose the phone number from the résumé on the public site.
- Use real résumé-derived claims only; do not invent employers, clients, credentials, metrics, or live URLs.
- Respect `prefers-reduced-motion`, keyboard navigation, mobile layouts, and visible focus states.
- Publish each project only after GitHub tooling/authentication is available; publish the portfolio to a hosted URL after a successful build.

---

### Task 1: Create the isolated portfolio surface

**Files:**
- Create: `D:\PORTIFOLHO\portfolio\` site scaffold
- Create: `D:\PORTIFOLHO\portfolio\src\data\portfolio.ts`
- Test: `D:\PORTIFOLHO\portfolio\src\data\portfolio.test.ts`

**Interfaces:**
- Produces: `portfolioProjects`, `profile`, and `certifications` typed content for the page.

- [ ] **Step 1: Write the failing content test**

```ts
import { portfolioProjects, profile } from './portfolio';
import { expect, test } from 'vitest';

test('publishes the two real project records and public contact links', () => {
  expect(portfolioProjects.map((project) => project.slug)).toEqual(['signal', 'color-cycle']);
  expect(profile.links.github).toContain('github.com/ledumape');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- portfolio.test.ts`
Expected: FAIL because the module does not exist.

- [ ] **Step 3: Implement minimal typed content**

```ts
export const portfolioProjects = [
  { slug: 'signal', title: 'Signal', status: 'Em produção local' },
  { slug: 'color-cycle', title: 'Color Cycle', status: 'Mini Program Zepp OS' },
] as const;
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- portfolio.test.ts`
Expected: PASS.

### Task 2: Build the portfolio experience

**Files:**
- Create: `D:\PORTIFOLHO\portfolio\src\app\page.tsx`
- Create: `D:\PORTIFOLHO\portfolio\src\app\globals.css`
- Modify: `D:\PORTIFOLHO\portfolio\src\app\layout.tsx`
- Test: `D:\PORTIFOLHO\portfolio\src\app\page.test.tsx`

**Interfaces:**
- Consumes: `profile`, `portfolioProjects`, and `certifications`.
- Produces: semantic sections for introduction, work, expertise, certifications, and contact.

- [ ] **Step 1: Write the failing page test**

```tsx
test('renders both projects and the contact call to action', () => {
  render(<Home />);
  expect(screen.getByRole('heading', { name: /Leonardo Penna/i })).toBeInTheDocument();
  expect(screen.getByText('Signal')).toBeInTheDocument();
  expect(screen.getByText('Color Cycle')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- page.test.tsx`
Expected: FAIL because the finished page is not implemented.

- [ ] **Step 3: Implement the page and responsive visual system**

Create a distinct engineering-notebook visual world: restrained midnight blue, electric cyan, warm paper, editorial type, and a single animated signal trace that connects the work sections. Add project cards, real technology lists, external links, and progressively enhanced reveal motion.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- page.test.tsx`
Expected: PASS.

### Task 3: Validate and host the portfolio

**Files:**
- Modify: `D:\PORTIFOLHO\portfolio\.openai\hosting.json`
- Create: `D:\PORTIFOLHO\portfolio\public\og.png`

- [ ] **Step 1: Build the portfolio**

Run: `npm run build`
Expected: exit code 0.

- [ ] **Step 2: Publish the validated source**

Create a Sites project, deploy privately if supported, and verify deployment success.

### Task 4: Publish source projects to GitHub

**Files:**
- Modify: `D:\PORTIFOLHO\README.md` only if its project status needs correction
- Modify: `D:\projeto relogio\README.md` only if its project status needs correction

- [ ] **Step 1: Check GitHub CLI and authentication**

Run: `gh --version && gh auth status`
Expected: GitHub CLI installed and authenticated.

- [ ] **Step 2: Initialize and publish each project**

Initialize separate repositories, ensure `config.local.js` remains ignored, commit only each project’s own source, then push to GitHub.

- [ ] **Step 3: Verify public repository URLs**

Run: `gh repo view --json url -q .url` from each project.
Expected: two distinct repository URLs.

## Self-Review

- Coverage: Tasks 1–2 cover résumé-grounded content and the visual portfolio; Task 3 covers online deployment; Task 4 covers the two GitHub repositories.
- Gaps: GitHub publication is blocked until GitHub CLI is installed and authenticated; the plan does not manufacture a GitHub identity or publish a private API key.
- Type consistency: The page consumes the typed records introduced by Task 1.
