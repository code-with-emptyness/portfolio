# Full-Stack Integration Guide (React + Django REST Framework)

This note explains how your React frontend (`Frontend/src/`) connects to your Django backend (`Backend/Portfolio/`) without changing any UI design.

---

## 1. The Architecture: Two Servers Talking via JSON

```text
React + Vite (:5173)  --- fetch("http://127.0.0.1:8000/api/...") --->  Django + DRF (:8000)
                      <--- JSON response (CORS allowed) -----------
```

- **CORS (`Pbackend/settings.py`):** Browsers block requests from `:5173` to `:8000` by default. Adding `CORS_ALLOWED_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173']` tells the browser that your React app is trusted.

---

## 2. Central API Client & Data Mappers (`Frontend/src/api/portfolioApi.ts`)

Instead of calling `fetch()` inside every component or changing your React component JSX, we created **one** API file with mapper functions:

```ts
## 1. Base URL uses Vite env var in production, localhost:8000 in dev
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

## 2. Mapper converts Django field names -> React component field names
export function mapProject(raw: any): Project {
  return {
    id: String(raw.id),
    slug: raw.slug,
    title: raw.project_name,                         ## Django: project_name -> React: title
    subtitle: raw.mini_bio || '',                    ## Django: mini_bio     -> React: subtitle
    coverImage: raw.project_image || raw.project_image_url || '',
    images: (raw.screenshots || [])                  ## Unwrap nested ProjectScreenshots objects
      .map((s: any) => s.image || s.image_url)
      .filter(Boolean),
    /* ... */
  };
}
```

### Why Mappers + Fallbacks Are an Industry Pattern
1. **Zero UI refactor:** Your React components (`FeaturedProjects`, `ProjectsPage`, `ProjectDetailPage`, `Skills`, `Services`) keep their exact TypeScript interfaces and CSS untouched.
2. **Graceful fallback:** If the backend is temporarily offline while you're working on UI, components fall back to `portfolioData.ts` instead of crashing with a blank screen.

---

## 3. Matching `Contact.project_type` Choices

In `app1/models.py`, `Contact.project_type` uses `(value, label)` choices like `("site", "Web Development")`.
In `ContactPage.tsx`, the `<select>` displays the human `label` (`"Web Development"`) while storing and sending the exact `value` (`"site"`) to `POST /api/contact/`:

```ts
const PROJECT_TYPES = [
  { value: 'site', label: 'Web Development' },         ## value matches Django DB choice; label is shown in UI
  { value: 'full stack', label: 'Full-Stack Application' },
  /* ... */
];
```

---

## 4. Running Locally

```bash
## Terminal 1 — Django Backend (:8000)
cd Backend/Portfolio
/home/vijay/CODE/Portfolio/Backend/.venv/bin/python manage.py runserver

## Terminal 2 — React + Vite Frontend (:5173)
cd Frontend
npm run dev
```
