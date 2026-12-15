# Hishab ERP (frontend)

Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn-style components on Radix UI.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Folder structure
- `src/app` routes: `(erp)` holds the app pages, `login` is separate
- `src/components/ui` base components (shadcn pattern)
- `src/components/layout` sidebar, header, search
- `src/components/shared` data table, form dialog, summary strip
- `src/components/modules` one file per ERP screen
- `src/lib` types, demo data, helpers

## Before going live
This is a frontend with demo data. Still needed:
1. Backend/API. Replace `save` and `remove` in `components/providers/data-provider.tsx`. Data currently resets on reload.
2. Authentication and route protection. The login screen accepts anything.
3. Role based permissions and server side validation.
4. Line items on sales, purchase and invoices (currently totals only).
