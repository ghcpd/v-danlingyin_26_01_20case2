# FAQ Knowledge Base

Single-page FAQ viewer with toggleable answers. Only one answer can be expanded at a time and clicking an open question collapses it.

## Stack
- Vite + React + TypeScript
- Styling in CSS (no external UI kit)

## Requirements covered
- List of FAQ items with questions and answers
- Click to toggle an answer; clicking an open one collapses it
- Only one answer stays expanded at a time
- Data stored in code (see [src/data/faqs.ts](src/data/faqs.ts))
- Single-page application

## Getting started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
   The app runs on http://localhost:5173 by default.
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Project structure
- [src/main.tsx](src/main.tsx): App entry and render
- [src/App.tsx](src/App.tsx): Page layout and accordion logic
- [src/components/FAQItem.tsx](src/components/FAQItem.tsx): FAQ item UI
- [src/data/faqs.ts](src/data/faqs.ts): Hardcoded FAQ data
- [src/index.css](src/index.css): Theme and layout styles

## Notes
- No backend or API calls; everything is bundled client-side.
- The interface is responsive for desktop and mobile widths.
