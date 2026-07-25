<h1 align="center">
  🚀 Santosh Yadav — Personal Portfolio & AI Website Builder
</h1>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/FormSubmit-34A853?style=for-the-badge&logo=gmail&logoColor=white"/>
  <img src="https://img.shields.io/badge/Responsive-Design-blueviolet?style=for-the-badge"/>
</p>

<p align="center">
  A premium, fully responsive personal portfolio website built with vanilla HTML, CSS, and JavaScript — featuring a <strong>Wix/WordPress-style AI Page Customizer</strong> engine, 4 design themes, real-time contact form, and animated UI components.
</p>

<p align="center">
  <a href="https://santosh-yadav.antigravity.ai" target="_blank">🌐 Live Demo</a> &nbsp;|&nbsp;
  <a href="https://github.com/Sant7124" target="_blank">👨‍💻 GitHub</a> &nbsp;|&nbsp;
  <a href="mailto:sant7124@gmail.com">📧 Contact</a>
</p>

---

## ✨ Features

### 🎨 AI-Powered Page Customizer (Wix/WordPress Style)
- **4 Premium Themes** — Glassmorphism Dark, Cyberpunk Tech, Royal Gold, Minimalist Light
- **Live Inline Editing** — Click any text to edit it directly on the page
- **AI Content Rewriter** — Simulated LLM assistant rewrites page content in 4 voices: Corporate, Creative Tech, Minimal, and Hinglish (Desi Vibe)
- **Section Sorter** — Drag sections up/down to rearrange the page layout
- **Background Particles** — Interactive animated canvas overlay
- **Layout Grid Lines** — Wix-style blueprint guides for visual alignment
- **Publish Portfolio** — Simulated deployment modal with progress tracking, URL copy, and LinkedIn/Drive share

### 💼 Portfolio Sections
| Section | Content |
|---|---|
| **Hero** | Profile photo, name, tagline, bio, CTA buttons |
| **Featured Projects** | ExplainO AI SaaS, DigiFootprint OSINT, Internship Recommender, ShieldVision AI (Ongoing) |
| **My Expertise** | Languages, Frontend, Backend, AI/ML, Tools — with platform logos |
| **Education & Certifications** | Academic timeline + certifications + coding profile cards |
| **Get In Touch** | Live contact form (emails delivered to Gmail via FormSubmit AJAX) |

### 📬 Fully Functional Contact Form
- Submissions sent in real-time to **sant7124@gmail.com** via [FormSubmit](https://formsubmit.co)
- No backend server required — pure AJAX/JSON
- **Green success popup** with auto-dismiss (2.5 second timer + progress bar)
- Loading state on submit button, graceful error handling

### 📱 Fully Responsive
- **3 breakpoints**: ≤ 1024px (tablet), ≤ 768px (mobile), ≤ 480px (small phone)
- Adapts hero, grids, skills, coding cards, forms, and typography at every breakpoint

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 (Semantic) |
| Styling | Vanilla CSS3 (Custom Properties, Grid, Flexbox, Animations) |
| Logic | Vanilla JavaScript (ES6+, LocalStorage, Fetch API) |
| Fonts | Google Fonts — Cabinet Grotesk, Plus Jakarta Sans, Space Grotesk, Playfair Display |
| Contact Backend | [FormSubmit.co](https://formsubmit.co) (no server needed) |
| Icons/Logos | Inline SVG |
| Dev Server | Python `http.server` (local) |

---

## 📁 Project Structure

```text
Personal_Portfolio/
├── index.html          # Main HTML — all sections + modals
├── index.css           # Design system — variables, themes, components, responsive
├── index.js            # All JS logic — customizer, themes, particles, contact form
├── assets/
│   └── profile.jpg     # Profile photo
├── .gitignore
└── README.md
```

---

## 🚀 Running Locally

### Option 1 — Python (No install needed)
```bash
cd Personal_Portfolio
python -m http.server 8000
```
Open → [http://localhost:8000](http://localhost:8000)

### Option 2 — Node.js (npx)
```bash
npx serve .
```

### Option 3 — VS Code Live Server
Install the **Live Server** extension → Right-click `index.html` → **Open with Live Server**

---

## ☁️ Deployment Guide

This is a **pure static site** — no build step required. Deploy anywhere that serves static files.

### 🟢 Render (Recommended)
1. Push the project to a GitHub repository
2. Go to [render.com](https://render.com) → **New → Static Site**
3. Connect your GitHub repo
4. Settings:
   - **Build Command**: _(leave empty)_
   - **Publish Directory**: `.` _(root)_
5. Click **Deploy Site** ✅

### 🚂 Railway
1. Push to GitHub
2. Go to [railway.app](https://railway.app) → **New Project → Deploy from GitHub Repo**
3. Select repo → Railway auto-detects static site
4. Done ✅

### ▲ Vercel
```bash
npx vercel --prod
```
Or connect GitHub repo at [vercel.com](https://vercel.com) → Import → Deploy ✅

### 🌐 GitHub Pages
1. Push to GitHub repo
2. Go to **Settings → Pages**
3. Source: **Deploy from a branch** → `main` → `/ (root)`
4. Your site will be live at `https://yourusername.github.io/Personal_Portfolio/` ✅

### 🔵 Netlify
Drag & drop the `Personal_Portfolio` folder onto [netlify.com/drop](https://app.netlify.com/drop) ✅

---

## 📬 Contact Form Setup (FormSubmit)

The contact form uses **FormSubmit** for email delivery — no server needed.

1. The form POSTs to: `https://formsubmit.co/ajax/sant7124@gmail.com`
2. On **first submission**, FormSubmit sends a **confirmation email** to activate the endpoint
3. Click **Confirm** in that email → all future submissions land directly in Gmail
4. Emails are formatted as clean HTML tables (Name, Email, Subject, Message)

> **Note**: If you fork this project, replace `sant7124@gmail.com` in `index.js` (line ~600) with your own email address and re-confirm.

---

## 🎨 Themes Preview

| Theme | Style |
|---|---|
| 🔮 **Glassmorphism Dark** | Purple glow, frosted glass cards, particle effects |
| ⚡ **Cyberpunk Tech** | Monospace grid, toxic cyan/yellow neon, sharp corners |
| 👑 **Royal Gold** | Dark navy with warm gold accents, elegant typography |
| ☀️ **Minimalist Light** | Clean white space, teal accents, crisp borders |

---

## 📊 Projects Showcased

| Project | Category | Status |
|---|---|---|
| [ExplainO](https://github.com/Sant7124/ExplainO) | AI SaaS / RAG | ✅ Live |
| [DigiFootprint](https://github.com/Sant7124/Digi_Footprint) | Cybersecurity / OSINT | ✅ Live |
| [Internship Recommender](https://github.com/Sant7124/internship_rec) | ML / Recommendation | ✅ Live |
| [ShieldVision AI](https://github.com/Sant7124/ShieldVision) | Cybersecurity / AI | 🔄 Ongoing |

---

## 🔗 Coding Profiles

[![LeetCode](https://img.shields.io/badge/LeetCode-@Mr__Phikin-FFA116?style=flat&logo=leetcode&logoColor=white)](https://leetcode.com/u/Mr_Phikin/)
[![GitHub](https://img.shields.io/badge/GitHub-@Sant7124-181717?style=flat&logo=github&logoColor=white)](https://github.com/Sant7124)
[![HackerRank](https://img.shields.io/badge/HackerRank-@Mr__Phikin-00EA64?style=flat&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/profile/Mr_Phikin)
[![GeeksforGeeks](https://img.shields.io/badge/GeeksforGeeks-@santosh074-2F8D46?style=flat&logo=geeksforgeeks&logoColor=white)](https://www.geeksforgeeks.org/profile/santosh074)

---

## 👤 About the Developer

**Santosh Yadav**  
B.Tech Computer Science Engineering — Dronacharya Group of Institutions, Greater Noida (2023–2027)

- 📧 Email: [sant7124@gmail.com](mailto:sant7124@gmail.com)
- 📱 Phone: +91 7275169132
- 📍 Location: Greater Noida, India

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).  
Feel free to fork, customize, and deploy your own version — just give credit! 🙏

---

<p align="center">
  Built with ❤️ using <strong>HTML · CSS · JavaScript</strong> and powered by <strong>Antigravity AI</strong>
</p>
