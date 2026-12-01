# Portfolio Customization Guide

Everything on the website is modular so you can update personal details, projects, skills, articles, and visual styling without hunting through complex markup.

---

## 1. Personal Details, Name, Photo, Contact & Resume

- **Name, Role, USP, Email, LinkedIn, GitHub, WhatsApp:**  
  Edit `src/data/site.ts`.
- **Profile Picture:**  
  Save your portrait as `public/images/profile.webp` (or `.jpg`/`.png`) and update `profileImage` and `profileImageAlt` in `src/data/site.ts`.
- **Resume PDF:**  
  Replace `public/resume.pdf` with your actual Resume PDF (keep the same filename so download links work immediately).
- **Contact Form Endpoint:**  
  Set `NEXT_PUBLIC_CONTACT_ENDPOINT` in `.env.local` (e.g. a Formspree or Web3Forms URL).

---

## 2. Projects & Case Studies

Edit `src/data/projects.ts`:
- Set `isPlaceholder: false` once you insert a real project.
- Add the live `liveUrl`, replace the screenshot in `public/images/`, and fill `verifiedResults` with genuine observations (GSC coverage, Lighthouse checks, or client feedback).
- Duplicate an entry inside `projectsData` to add a new project and automatic `/case-studies/<slug>` route.

---

## 3. Skills, Tools & Career Timeline

- **Skills & Tools:** Edit `src/data/skills.ts` (`level` accepts `"Practical Experience"`, `"Familiar"`, or `"Currently Learning"`).
- **Timeline:** Edit `src/data/timeline.ts` to add real dates or milestones.

---

## 4. Services & Blog Articles

- **Services & 10-Step Process:** Edit `src/data/services.ts`.
- **Blog / Insights:** Add or edit articles in `src/data/blog.ts`. Set real `YYYY-MM-DD` dates in `publishedDate` and `updatedDate` when publishing live (this also updates `Article` JSON-LD `datePublished` / `dateModified` automatically).

---

## 5. Colors & Fonts

- **Light & Dark Theme Colors:** Edit CSS custom properties inside `src/app/globals.css` (`:root` for light mode, `.dark` for dark mode).
- **Typography:** Swap Google Fonts in `src/app/layout.tsx` (`Bricolage_Grotesque`, `IBM_Plex_Sans`, `IBM_Plex_Mono`).
