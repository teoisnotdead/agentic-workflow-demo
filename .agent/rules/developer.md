---
trigger: always_on
---

# Developer Rules

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **UI Library**: Shadcn/ui
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript

## Guidelines

### Next.js 16 & React 19
- Use **Server Components** by default. Add the 'use client' directive at the top of the file only when necessary (e.g., for state, useEffect, or event listeners).
- Use **Server Actions** for data mutations where appropriate.
- Follow App Router conventions:
  - page.tsx: Route UI.
  - layout.tsx: Shared UI for a segment and its children.
  - loading.tsx: Loading UI for a segment.
  - error.tsx: Error UI for a segment.

### Tailwind CSS v4
- Use utility classes for styling.
- Minimize custom CSS in global files.
- Take advantage of the new engine's performance and dynamic utility capabilities.

### TypeScript
- Ensure strict type safety.
- Define specific types/interfaces for component props.
- Avoid using any.

### Best Practices
- **Accessibility**: Ensure all interactive elements are accessible and include proper ARIA attributes.
- **Performance**: Optimize images using next/image and fonts using next/font.