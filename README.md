# Anurag Singh — Personal Portfolio Website

A modern, responsive, dark-theme (with light-mode toggle) personal portfolio built for **Anurag Singh**. It runs with **zero build tools and zero external frameworks**—just clean HTML5, CSS3, ES6 JavaScript, and a single centralized data file (`data/portfolio-data.js`).

---

## Project Structure

```text
anurag-singh-portfolio/
├── index.html                    # Semantic, SEO-friendly HTML layout & structured data
├── styles.css                    # Design system (Dark & Light themes, animations, responsive grid)
├── app.js                        # Dynamic content renderer & interactive UI engine
├── data/
│   └── portfolio-data.js         # SINGLE FILE TO EDIT for all portfolio content
├── assets/
│   ├── Anurag_Singh_Resume.pdf   # Downloadable resume PDF
│   ├── anurag-headshot.jpg       # Hero circular studio portrait
│   ├── anurag-casual.jpg         # About Me portrait photo
│   ├── project-diamond-ml.jpg    # Diamond Price Prediction project visual
│   └── project-chatbot-ai.jpg    # AI Room Booking Chatbot project visual
└── README.md                     # This editing & deployment guide
```

---

## Preview Locally

You can preview immediately in two ways:
1. **Quick open:** Double-click `index.html` to open it in any browser (Chrome, Edge, Firefox, Safari).
2. **VS Code Live Server (recommended while editing):** Install the *Live Server* extension in VS Code, right-click `index.html`, and select **Open with Live Server**.

---

## How to Edit Your Portfolio (No HTML/CSS Needed!)

Open **`data/portfolio-data.js`** in VS Code or any text editor. Every section on the site reads directly from this file:

### 1. Personal Info, Headline, Intro, Email & Phone
Edit the `personal` object at the top:
- `fullName`, `headlinePrefix`, `headlineHighlight`, `headlineSuffix`
- `statusBadge` (e.g., `"Open to Software Engineer / Backend Developer Roles"`)
- `intro`, `location`, `email`, `phone`
- `portraitBadges` (the floating badges around your hero portrait)

### 2. Social Links (LinkedIn, GitHub, LeetCode, CodeChef, etc.)
Add, edit, or reorder entries inside `socials: [...]`.
Supported built-in icon keys: `linkedin`, `github`, `mail`, `phone`, `globe`, `code`, `trophy`.

### 3. Photos & Resume PDF
- Replace `assets/anurag-headshot.jpg` with your updated formal photo (square 1:1 works best).
- Replace `assets/anurag-casual.jpg` with your updated About Me photo (portrait 3:4 works best).
- Replace `assets/Anurag_Singh_Resume.pdf` whenever you update your resume (keep the same filename, or update `personal.resumePath`).

### 4. Skills & Expertise
Inside `skillCategories: [...]`, you can:
- Add a skill by appending `{ name: "SQL", tag: "Database" }` to any category's `skills` array.
- Add a whole new category (filter tabs update automatically!).

### 5. Add, Edit, or Remove Projects
Inside `projects: [...]`, copy an existing project block and edit its fields:
```js
{
  id: "my-new-project",
  title: "My New Project",
  category: "Backend Engineering",
  featured: true,
  image: "assets/my-new-project.jpg",
  imageAlt: "Short description of the preview image",
  summary: "One concise sentence describing what the project solves.",
  technologies: ["Python", "FastAPI", "PostgreSQL"],
  githubUrl: "https://github.com/anuragsingz/my-new-project",
  liveDemoUrl: "https://my-new-project.example.com", // Leave "" to hide the Live Demo button
  highlights: [
    "Key technical achievement #1",
    "Key technical achievement #2"
  ],
  outcome: "Measurable impact or end result."
}
```
> When `liveDemoUrl` is `""`, the Live Demo button hides automatically.

### 6. Education, Internships, Experience & Certifications Timeline
Edit `timeline: [...]`. Supported `type` values:
- `"education"`
- `"certification"`
- `"experience"` (when you add an internship or job, the **Experience** filter tab appears automatically!)

### 7. Achievements & Certifications Cards
Edit `certifications: [...]` and `achievements: [...]`.

### 8. Enable Silent Contact Form Delivery (Optional)
Right now, the contact form validates every field and opens the visitor's default email app pre-filled with their message to `a4anuragjii@gmail.com`—so it works immediately with zero setup.

To receive submissions silently without opening an email client:
1. Create a free form on [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com).
2. Copy your endpoint URL (e.g. `https://formspree.io/f/abcd1234`).
3. Paste it into `contact.formEndpoint` inside `data/portfolio-data.js`:
   ```js
   formEndpoint: "https://formspree.io/f/abcd1234"
   ```

---

## Deploying Online (Free)

### Option A: GitHub Pages (Recommended)
1. Create a new public repository on GitHub (e.g., `anuragsingz.github.io` or `portfolio`).
2. Upload all files inside this folder (`index.html`, `styles.css`, `app.js`, `data/`, `assets/`, `README.md`).
3. Go to **Settings → Pages → Build and deployment**.
4. Under **Source**, choose **Deploy from a branch** → `main` → `/ (root)` → **Save**.
5. Your portfolio will be live at `https://anuragsingz.github.io/` within ~1 minute!

### Option B: Netlify (Drag & Drop)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `anurag-singh-portfolio` folder onto the page.
3. Done! Netlify gives you a live HTTPS URL instantly.

### Option C: Vercel
1. Push the folder to a GitHub repo.
2. Import it at [vercel.com/new](https://vercel.com/new) with **Framework Preset: Other** and click **Deploy**.

---

## Built-In Features
- Obsidian dark default theme + crisp light mode toggle (saved in `localStorage`)
- Smooth scroll-spy navigation bar with top progress line & responsive mobile drawer
- Animated ambient orbs, subtle dot grid & lightweight constellation canvas (honors `prefers-reduced-motion`)
- Cursor spotlight hover effects on glassmorphic cards
- Filterable Skills and Education/Milestones timeline
- Interactive Project detail modal with keyboard accessibility (`Enter` / `Esc`)
- One-click Email & Phone copy buttons with toast notifications
- Validated Contact form with Formspree/Web3Forms support + instant `mailto:` fallback
- Floating Back-to-Top button with circular scroll-progress indicator
- Downloadable actual resume PDF (`assets/Anurag_Singh_Resume.pdf`)
- SEO meta tags, Open Graph preview tags, SVG favicon, and JSON-LD `Person` schema
