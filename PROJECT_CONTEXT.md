# Portfolio Project — Full Context (handoff for a new chat)

Paste this file into a new chat so the assistant knows everything done so far.

---

## 1. Who / what

- **Owner:** Vijaya Krishnan J — B.Tech Information Technology, Meenakshi College of Engineering, Chennai. CGPA 7.9/10, graduating May 2026.
- **Goal:** Rebuild my developer portfolio **from scratch** with the same dark-purple look as my old site, but with cleaner content.
- **Title used on the site:** "Software Developer & Aspiring Data Engineer"
- **Old live site (reference design):** https://vijay-portfolio-jet-one.vercel.app/
- **Old project folder (reference only, don't edit):** `C:\Users\VIJAY56\OneDrive\Documents\Projects\VIJAYA_KRISHNAN_PORTFOLIO`
- **New project folder (the one we work in):** `C:\Users\VIJAY56\OneDrive\Documents\Projects\Vijay - Portfolio`
- **GitHub repo for the new site:** https://github.com/VIJAYAKRISHNANJ/VijayaKrishnanJ-Portfolio (branch `main`)

## 2. Tech stack

Frontend-only (static) site — no backend, no database.

| Part | Tech |
|---|---|
| Language | JavaScript (JSX) |
| UI | React 18 |
| Build / dev server | Vite 5 |
| Styling | Tailwind CSS 3 (+ PostCSS, Autoprefixer) |
| Animation | Framer Motion |
| Icons | lucide-react |
| Fonts | Google Fonts — Sora (headings), Outfit (body) |
| Tooling | Node.js + npm |
| Version control | Git + GitHub |
| Hosting (planned) | Vercel (import the GitHub repo) |

Why no Express: a portfolio only displays info, so static hosting is free/fast. Optional future idea: a Contact form backed by Node + Express + MongoDB to make it MERN (needs separate backend hosting, e.g. Render).

## 3. Design system

- Colors (in `tailwind.config.js`): `midnight #0B001A` (background), `violetGlow #8B5CF6`, `orchidGlow #A855F7`, `panel rgba(22,8,45,0.68)` (glass cards), `stroke rgba(167,139,250,0.18)` (borders).
- Shadows: `shadow-neon`, `shadow-panel`. Background grid: `bg-grid`.
- `.glass` utility class in `src/index.css` = frosted glass card.
- Animations: sections fade/slide in on scroll (Framer Motion `whileInView`), cards lift on hover.
- `src/index.css` has `.orbit-ring` / `.animate-spin-slow` (photo rings) and marquee pause/reduced-motion rules. Tailwind config has `animate-marquee` / `animate-marquee-reverse`.

## 4. File structure

```text
Vijay - Portfolio/
├── public/
│   ├── profile.jpg        (copied from old site's IMAGE-VIJAY.jpg)
│   └── resume.pdf         (copied from OLD site — NOT the latest resume, see §8)
├── src/
│   ├── data/portfolio.js  ← ALL content lives here (profile, navLinks, about,
│   │                        skills, experience, floatingTech, heroStats)
│   ├── components/
│   │   ├── Navbar.jsx         fixed glass top bar, active-section pill, mobile menu, Resume button
│   │   ├── Hero.jsx           home section
│   │   ├── SkillMarquee.jsx   two scrolling rows of all skills (used in Hero)
│   │   ├── SectionHeading.jsx shared section heading (eyebrow, title, subtitle)
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   └── Experience.jsx
│   ├── App.jsx            page order: Navbar → Hero → About → Skills → Experience
│   ├── index.css
│   └── main.jsx
├── index.html             title + meta description + og: tags (link previews)
├── tailwind.config.js, postcss.config.js, vite.config.js, package.json
├── .gitignore             node_modules, dist, .env, .claude
└── .claude/launch.json    preview config (npm run dev, port 5173) — git-ignored
```

## 5. Sections built (status)

### Navbar ✅
Links: Home, About, Skills, Experience, Projects, Contact (Projects/Contact not built yet, links go nowhere). Logo "VKJ". Resume button downloads `/resume.pdf`.

### Hero / Home ✅
- Badge "Code. Learn. Build. Repeat", "Hello, I'm", name, title.
- Tagline: "I turn ideas into full-stack applications with Java, Spring Boot and React — and I'm growing into data engineering, building the pipelines that turn raw data into real insight."
- All 32 skills shown as two opposite-direction scrolling rows (pause on hover).
- Buttons: Download Resume, Contact Me. Social icons: GitHub, LinkedIn, Codolio, Email.
- **Contact Me + Email open Gmail web compose** (`mail.google.com/mail/?view=cm…`) because `mailto:` didn't work without a mail app. Contact Me will auto-scroll to `#contact` once that section exists.
- Stats: 6+ Internships & trainings, 5+ Projects built, 2026 B.Tech IT graduate.
- **Photo graphics copied exactly from the old portfolio:** glow, outer ring, spinning dashed orbit ring, 9 floating tech badges (HTML, CSS, JavaScript, React, Java, Spring Boot, MySQL, MongoDB, GitHub), floating glass square frame, spinning conic light inside the circle. ("Open to work" label was removed.)
- Mobile: photo above text.

### About ✅ (was removed once, then restored — keep it)
- Heading "My Journey", subtitle "From curiosity to building full-stack applications — and next, data."
- 3-paragraph "Journey story" (curiosity → B.Tech → six internships + Aakam HRMS / Recruitment System → data engineering goal).
- Chips: Chennai, India · English · Tamil.
- Education card: B.Tech — Information Technology, Meenakshi College of Engineering, Chennai, CGPA 7.9/10, May 2026.
- 6 strength cards: Backend APIs, Frontend, Databases, Security, Problem Solving, Data Engineering (Currently learning).

### Skills ✅
- Heading "Technologies I Use to Build Applications", subtitle "The tools I build with — across backend, frontend, databases and everything in between."
- 6 glass cards (no count number in the corner — removed on request):
  - **Languages:** Java, JavaScript, TypeScript, SQL
  - **Frontend:** React.js, HTML5, CSS3, Tailwind CSS, React Router, Axios
  - **Backend:** Spring Boot, Spring Security, Spring Data JPA, Hibernate, JWT, Node.js, Express.js, REST APIs
  - **Databases:** MySQL, PostgreSQL, MongoDB
  - **Tools:** Git, GitHub, Postman, Maven, IntelliJ IDEA, VS Code, Vercel
  - **Core:** DSA, OOP, RBAC, Responsive Design
- Deliberately removed from the old list: Microservices (no project uses it), Eclipse, JDBC. MERN is covered by MongoDB/Express/React/Node (no separate "MERN" chip).

### Experience ✅
- Heading "Hands-On Experience", subtitle "Internships and training where I turned classroom concepts into working code."
- Vertical glowing timeline; desktop zig-zag (slightly overlapped), mobile single column. Each card: dates, "Internship" tag, role, company, location, **3 bullets each**, tech tags.
- Entries (newest first, from LinkedIn):
  1. Java Full Stack Development — TNS India Foundation (Powered by Capgemini) — Dec 2025–Feb 2026 — Chennai, On-site
  2. Essential of Internet of Things — NSIC Technical Services Centre — Oct–Dec 2025 — Chennai
  3. Frontend Development Intern — CodeAlpha — Oct–Nov 2025 — Remote
  4. Java Developer — Career Craft Academy — Oct 2025 — Chennai, On-site
  5. Java Programming — NPTEL — Jul–Oct 2025 — Remote
  6. Web Development Intern — InLighnX Global Pvt Ltd (InLighn Tech) — Jul–Aug 2025 — Remote
- TNSIF + NPTEL bullets come from the resume; NSIC, CodeAlpha, Career Craft, InLighnX bullets are drafts I approved (based on tech tags — verify they're accurate).

### Not built yet ❌
- **Projects** (next priority) — use resume projects with real GitHub links:
  - Aakam HRMS — React, Node.js, Express.js, PostgreSQL, JWT roles — https://github.com/VIJAYAKRISHNANJ/Aakam-HRMS
  - TUCF (final year project) — React, Node, Express — https://github.com/VIJAYAKRISHNANJ/TUCF_BACKEND
  - Recruitment Management System — Java, Spring Boot, MySQL, React — https://github.com/VIJAYAKRISHNANJ/Recruitment-Management-System-Project
  - Smaller: Vijay StartupX (https://github.com/VIJAYAKRISHNANJ/VijayStarupX), Map Explorer (https://github.com/VIJAYAKRISHNANJ/Map-Explorer), Stocks Market Analysis (https://github.com/VIJAYAKRISHNANJ/stocks-market-analysis)
  - Cards: screenshot (or styled placeholder), description, tech tags, GitHub + Live Demo buttons. Need screenshots / live links from me.
- **Contact** — form (Web3Forms free, or optional Express + MongoDB backend) + contact details.
- **Footer** — name, socials, copyright.
- **Deploy** to Vercel from the GitHub repo.

## 6. My links

- GitHub: https://github.com/VIJAYAKRISHNANJ
- LinkedIn: https://www.linkedin.com/in/vijaya-krishnan-j-124a842a0
- Codolio: https://codolio.com/profile/VIJAYAKRISHNANJ
- Email: vijayakrishnan2727@gmail.com

## 7. Working preferences (important)

- **Before changing any visible wording (taglines, subtitles, headings, about text), give me 3–4 options and let me pick first.**
- Keep the same dark-purple glassmorphism style as the old site.
- Check every change in the browser (desktop + mobile).
- I use Windows; give commands for **Command Prompt (cmd)**.

## 8. Open issues / notes

- `public/resume.pdf` is the OLD site's resume, not my latest `C:\Users\VIJAY56\OneDrive\Documents\Vijaya Krishnan J - resume.pdf`. Decide which to use.
- Resume typos to fix: "Java Programmig" → "Java Programming"; TUCF "guideness" → "guidance"; TUCF bullet mentions "fitness data" (wrong project); phone link in PDF is missing the 91 country code; Aakam HRMS says JavaScript in tech list but TypeScript in a bullet.
- NPTEL dates differ: LinkedIn Jul–Oct 2025 vs resume Aug–Oct 2025 (site uses Jul–Oct).
- LinkedIn headline is a long keyword list — suggested: "Java Full Stack Developer | Spring Boot · React · REST APIs · MySQL" (or match the new title).
- For the "Aspiring Data Engineer" title, consider learning/adding Python, ETL, Spark/Airflow, a cloud platform, and a small data-pipeline project.
- Old portfolio problems (fixed in the new one): placeholder `github.com/username/...` project links, resume button opened a Drive folder, too many job titles, skills repeated many times, no og:image.

## 9. Git state

- Commits on `main`:
  - `83820ad` Portfolio: hero, skills and experience sections (pushed)
  - `b20b1b4` Add About section (**committed locally, NOT pushed yet** — run `git push`)
- This `PROJECT_CONTEXT.md` file is not committed.

## 10. How to run (Command Prompt)

```bat
cd /d "C:\Users\VIJAY56\OneDrive\Documents\Projects\Vijay - Portfolio"
npm run dev
```
Open http://localhost:5173 (or 5174 if 5173 is busy). `Ctrl + C` to stop.

Push changes:
```bat
git add -A
git commit -m "Describe your change"
git push
```
