# Viyas — Personal Portfolio

A crisp, responsive **light-theme** portfolio website built for **Viyas** (**Nandha College of Technology**), designed to scale cleanly to **N projects, achievements, skills, and milestones**.

## Files

- `index.html` — Semantic page structure, sections, project modal, Portfolio Studio drawer, and printable resume modal.
- `styles.css` — Light editorial design system with responsive layouts for desktop, tablet, and mobile, plus `@media print` resume styling.
- `data.js` — Single source of truth for profile info, Nandha College of Technology details, N projects, N achievements, skills, and journey timeline.
- `app.js` — Dynamic rendering engine, live search, category filters, N-item pagination (`Load More` / `Show All`), Portfolio Studio (`localStorage` persistence + `data.js` export), and scroll-spy navigation.

## Adding N Projects & Achievements

You have two easy ways to add as many projects or achievements as you want:

1. **In the Browser (`+ Add Item` button):** Click **+ Add Item** in the header (or **+ Add Project** / **+ Add Achievement** in each section) to add entries live. Changes persist in `localStorage`, and you can click **Export / Reset → Download Updated data.js** to save them permanently.
2. **Directly in `data.js`:** Append new objects to `window.PORTFOLIO_DATA.projects` or `window.PORTFOLIO_DATA.achievements`. Category filter pills, counters, and pagination update automatically.

## Running Locally

Open `index.html` directly in your browser, or run a quick local static server:

```bash
npx serve .
```
