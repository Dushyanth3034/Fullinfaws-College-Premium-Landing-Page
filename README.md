# Fullinfaws College – Premium Landing Page

[![React Version](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite Version](https://img.shields.io/badge/Vite-6.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind Version](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-F5A623?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Responsiveness](https://img.shields.io/badge/Responsive-Supported-2ECC71?style=for-the-badge)](#responsive-design)
[![Build Status](https://img.shields.io/badge/Build-Passing-28A745?style=for-the-badge)](#build)

A premium, single-page, highly interactive landing page designed for **Fullinfaws College**. Built using modern frontend architectures, this project features advanced glassmorphism components, scroll-linked animations, and pointer-tracking parallax overlays. Every asset, spacing metric, and responsive layout threshold is tailored to offer a seamless, immersive presentation on any screen size.

---

## 🔗 Live Demo

- **Live Website:** [Fullinfaws College Portal](https://effervescent-torte-2b46ad.netlify.app) _(Placeholder)_
- **GitHub Repository:** [Fullinfaws-College-Premium-Landing-Page](https://github.com/Dushyanth3034/Fullinfaws-College-Premium-Landing-Page) _(Placeholder)_

---

## 🖼️ Preview

![Project Preview Banner](https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop) _(Placeholder for screenshots/GIFs)_

---

## ✨ Features

- **Premium UI/UX Design:** Harmonious dark blue and gold color scheme combined with custom mesh backdrops, micro-shadows, and elegant typography.
- **Glassmorphism Theme:** Backdrop-blur filters applied to floating cards, badge elements, and sticky navbar containers.
- **Interactive Navigation Bar:** Features dynamic scroll tracking, a active section highlighter, and a "More" drop-down menu that aggregates items on compact laptop screens.
- **Responsive Layout Architecture:** Viewport containment rules allow sections to scale down automatically and fit standard screens without vertical clipping.
- **Framer Motion Orchestration:** Dynamic elements feature pointer-based springs, parallax scroll transformations, and scroll reveal hooks.
- **Dedicated Mobile Layout:** Specifically engineered staggered mobile gallery and full-width CTA actions to keep layouts visually clean on screen widths below 768px.
- **Rich Sections Included:**
  - 🏫 **Hero Section:** Centered text content with dynamic height bounds and a floating responsive image collage.
  - 📖 **About Section:** A sticky legacy milestones timeline with a scrolling progress tracker indicator.
  - 🎓 **Courses Section:** Highlighting degree programs, affiliations, and admission eligibility criteria.
  - 🛠️ **Facilities Section:** Interactive card grid presenting modern campus infrastructure and resources.
  - 👥 **Faculty Section:** Introducing the management council and academic department heads.
  - 🖼️ **Gallery Section:** High-resolution campus and event photos.
  - 📝 **Admissions Section:** Clear guide on registration steps and online portal entry.
  - 💬 **Testimonials Section:** Slider capturing student success stories and parent feedback.
  - 📞 **Contact Section:** Integrated feedback form, operating hours, and location maps.

---

## 🛠️ Tech Stack

| Dependency / Technology | Purpose |
| :--- | :--- |
| **React** | Component-driven UI rendering engine |
| **Vite** | Lightning-fast HMR and compilation bundler |
| **Tailwind CSS** | Utility-first responsive design framework |
| **Framer Motion** | Production-ready spring, transition, and hover animations |
| **Lucide React** | Sleek, modern outline vector iconography |
| **React Scroll** | Smooth animation scroll triggers for element targets |
| **React CountUp** | Numeric tick-up animations for campus stats |
| **HTML5 & CSS3** | Semantic layout structure and custom mesh backdrops |
| **JavaScript (ES6+)** | Dynamic logic, measurement hooks, and observers |

---

## 📂 Folder Structure

```text
fullinflaws/
├── public/                 # Static logos, icons, and asset manifests
├── src/
│   ├── assets/             # Shared graphic elements and background vectors
│   ├── components/         # Reusable layouts (Navbar.jsx, Footer.jsx, ScrollToTop.jsx)
│   ├── data/               # Project content configurations (collegeData.js)
│   ├── hooks/              # Custom Framer Motion trigger hooks (useAnimations.js)
│   ├── sections/           # Modular section components
│   │   ├── Hero.jsx        # Landing landing fold with dynamic calculations
│   │   ├── About.jsx       # Timeline element legacy track
│   │   ├── Courses.jsx     # Curriculum cards
│   │   ├── Facilities.jsx  # Grid layout of campus benefits
│   │   ├── Faculty.jsx     # Council layout
│   │   ├── Gallery.jsx     # Graphic portfolio
│   │   ├── Admissions.jsx  # Process steps
│   │   ├── Testimonials.jsx# Slider carousel
│   │   └── Contact.jsx     # Google maps embed & form
│   ├── App.jsx             # Main site builder orchestrator
│   ├── index.css           # Global custom classes and Tailwind layer masks
│   └── main.jsx            # Entry module
├── package.json            # Dependency mappings and build commands
├── vite.config.js          # Vite config
└── README.md               # Project documentation
```

---

## 🚀 Installation & Development

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Dushyanth3034/Fullinfaws-College-Premium-Landing-Page.git
   ```

2. **Navigate into the Project Folder:**
   ```bash
   cd Fullinfaws-College-Premium-Landing-Page
   ```

3. **Install Mapped Dependencies:**
   ```bash
   npm install
   ```

4. **Launch the Local Development Server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173/` (or the port specified in terminal).

---

## 📦 Build & Deployment

To compile the application bundle into optimized HTML, JS, and CSS chunks for production:

```bash
npm run build
```

To run a local server to preview the compiled production build:

```bash
npm run preview
```

---

## 📱 Responsive Design

The website is fully optimized for a broad grid of viewport screen widths:
- **Desktop (1920px+):** Ultra-wide layout columns with rich pointer transformations.
- **Laptops (1366px - 1536px):** Proportional image collage scaling and navigation auto-collapsing.
- **Tablets (768px - 1024px):** Stretched layout blocks with interactive gesture overlays.
- **Mobile (320px - 767px):** Custom sequential stacks, full-bleed touch buttons, and staggered grids.

---

## ⚡ Performance Optimization

- **GPU Acceleration:** Spring-driven properties run transforms on hardware layers for 60 FPS transitions.
- **Dynamic Viewport Containment:** Calculates navbar depth dynamically using resize observers to prevent layout overlap.
- **CSS Grid/Flexbox Layouts:** Modern layout techniques replace heavy nested wrapper components.
- **Image Performance:** Aspect-ratio locks prevent layout shifts (CLS) when assets load.

---

## 🎨 UI Highlights

<details>
<summary><b>Click to expand UI Details</b></summary>

- **Premium Hero:** Custom mouse parallax effects map pointer position to image rotations.
- **Floating Cards:** Subtle float keyframes with staggered start delays prevent synchronized card bounces.
- **Glassmorphism:** Layered `backdrop-blur-md` filters applied to white background overlays.
- **Gradient Accents:** Tailored linear gold-amber transition layers highlight potential highlights.
- **Micro Interactions:** Buttons expand and display animated transition arrows on hover.
</details>

---

## 🔮 Future Improvements

- [ ] **Dark Mode Toggle:** Smooth HSL-based theme switching.
- [ ] **Headless CMS Integration:** Managing courses and faculty data dynamically.
- [ ] **Interactive Admission Form:** Multi-step wizard validation for online registrations.
- [ ] **Student Dashboard:** Secure portal containing fee tracking and schedule details.

---

## 👤 Author

* **Name:** Dushyanth Kumar
* **GitHub:** [@Dushyanth3034](https://github.com/Dushyanth3034)
* **LinkedIn:** [dushy-linkedin](https://www.linkedin.com/in/dushy-kumar-a2564236b/) _(Placeholder)_
* **Portfolio:** [Kumar Portfolio](https://effervescent-torte-2b46ad.netlify.app)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](https://opensource.org/licenses/MIT) page for details.
