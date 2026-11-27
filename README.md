# Career Search

CPSC 481 (Tutorial 5, Group 2) prototype of a university career portal. Students find and apply to pre-filtered internship and entry-level postings and track their applications. Career Centre staff screen, publish and maintain postings and answer student reports.

Built with React, TypeScript, Vite, Redux Toolkit and Material UI.

## Getting started

```sh
npm install
npm run dev
```

## Available scripts

- `npm run dev` starts the development server.
- `npm run build` type-checks and builds the app for production.
- `npm run lint` checks the source with Oxlint.
- `npm run preview` serves the production build locally.

## Using the prototype

The app starts at `/`, where you choose the **Student View** or the **Staff View**.

**Student View**

- Current Postings: keyword search, Advanced Search filters and bookmarks.
- Posting pages: Quick Apply with saved documents, or apply on the employer's site.
- Current Applications: track application statuses.
- User Settings: application materials and preferences.
- Tutorial mode: a guided 6-step walkthrough.

**Staff View**

- Pending Review: screen a submitted posting (checklist, eligible years and programs, visa requirement, required documents), edit its details, then publish or discard it.
- Active Postings: edit or remove published postings.
- Student Reports: view a report, open the related posting, and reply or reply and resolve.

Publishing a posting in the Staff View makes it appear in the student's Current Postings.

## App structure

- `src/data/` holds the sample postings, pending postings and student reports.
- `src/store/` holds the Redux slices (`jobs`, `applications`, `user`, `staff`) and `persistence.ts`.
- `src/pages/student/` and `src/pages/staff/` hold the screens for each view.
- `src/components/` holds shared layout pieces (header, dashboard tiles, sortable table, tutorial dialog).

The Redux state is saved in `localStorage` and restored on page load. Clear the site data in your browser to reset the prototype to its sample data.
