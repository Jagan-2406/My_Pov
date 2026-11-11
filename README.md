# 🚀 Jagan's HUB — Personal Portfolio & Engineering POV

<div align="center">

[![Vite](https://img.shields.io/badge/Vite-v6+-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

<p align="center">
  <b>Personal portfolio of Jagan V N</b><br />
  <i>B.Tech in Artificial Intelligence & Data Science • Full-Stack Developer • Spatial Computing (AR) • Regional NLP</i>
</p>

[🌐 Live Portfolio](https://github.com/Jagan-2406/My_Pov) • [📄 Resume](public/Jagan-Resume.pdf) • [💬 Connect on LinkedIn](https://www.linkedin.com/in/jagan2406/) • [📧 Email Me](mailto:vasujagan382@gmail.com)

---

</div>

## 📌 Table of Contents

- [Overview](#-overview)
- [✨ Key Features](#-key-features)
- [🏆 Featured Projects](#-featured-projects)
- [🛠️ Tech Stack](#️-tech-stack)
- [📂 Project Structure](#-project-structure)
- [⚡ Quick Start & Run Locally](#-quick-start--run-locally)
- [📜 Available Scripts](#-available-scripts)
- [🔐 Environment Configuration](#-environment-configuration)
- [💼 Experience & Certifications](#-experience--certifications)
- [📬 Connect with Jagan](#-connect-with-jagan)
- [📄 License](#-license)

---

## 🌟 Overview

**Jagan's HUB** is a high-performance, editorial portfolio showcasing software engineering projects, research initiatives, and technical achievements. Designed with an intentional visual identity, interactive 3D WebGL scenes, and an embedded conversational assistant named **Jade**, the site serves as a live demonstration of modern frontend architecture, accessibility, and dynamic UX.

> *"Driven by curiosity. Focused on innovation. Committed to impact."*

---

## ✨ Key Features

- **Interactive 3D Hero Scene**: Built with Three.js and `@react-three/fiber` for real-time physics-style particles and responsive spatial interaction.
- **Jade AI Portfolio Assistant**: An embedded technical chatbot widget capable of answering questions about projects, hackathon awards, academic background, and contact details.
- **Dynamic Project Architecture Deep-Dives**: Detailed cards featuring problem statements, technical architecture breakdown, outcomes, and direct links to code & live demos.
- **Certificate Modal Viewer**: Interactive preview of authenticated certifications (IBM, Microsoft Power BI, Skill India / NPTEL, and Hackathon Winner credentials).
- **Dark / Light Mode**: Comprehensive theme switching with persistent local storage and fluid transitions.
- **Responsive & Accessible**: Strict adherence to semantic HTML, responsive layout scaling across all device viewports, and Oxlint-validated code health.

---

## 🏆 Featured Projects

| Project | Domain | Highlights & Impact | Source & Demo |
| :--- | :--- | :--- | :--- |
| **Smart Appointment Scheduling System** | Full-Stack Web & Distributed Systems | 🥇 **1st Prize Winner — IBM Naan Mudhalvan Hackathon (₹25,000)**<br />Role-based access engine (Admin, Provider, Patient) with real-time conflict-free scheduling on React, Node.js, and MongoDB. | [💻 GitHub](https://github.com/Jagan-2406/Appointment_Scheduling) • [🔗 Live Demo](https://appointment-scheduling-zeta.vercel.app) |
| **Solla Marandha Kadhai** | NLP & Indic Language Tech | Contextual conversational AI platform for regional Tamil language education using Python Flask microservices, Open-Tamil morphological parser, Claude API, and Web Speech API. | [💻 GitHub](https://github.com/Jagan-2406/Solla_marandha_kadhai.git) • [🔗 Live Demo](https://solla-marandha-kadhai.vercel.app) |
| **Earthquake Awareness Using AR** | Spatial Computing & AR | Mobile disaster preparedness simulation projecting Richter-scale seismic vibrations and room hazards onto physical environments using Unity3D, Google ARCore, and C#. | [💻 GitHub](https://github.com/Jagan-2406/My-AR) |

---

## 🛠️ Tech Stack

### Core Frontend & UI
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (strict mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **3D Graphics & Animation**: [Three.js](https://threejs.org/), [@react-three/fiber](https://r3f.docs.pmnd.rs/), [@react-three/drei](https://github.com/pmndrs/drei)
- **Icons**: [Lucide React](https://lucide.dev/)

### Engineering & Tooling
- **Linting & Quality**: [Oxlint](https://oxc-project.github.io/)
- **CSS Processing**: PostCSS & Autoprefixer
- **Version Control**: Git & GitHub

---

## 📂 Project Structure

```text
portfolio/
├── public/                     # Static assets, certificate images, and icons
│   ├── Jagan-Resume.pdf        # Downloadable resume
│   ├── NM IBM - HACK.png       # Award certificate
│   ├── MICROSOFT-BI.png        # Microsoft certification
│   ├── ...                     # Experience & NPTEL credentials
├── src/
│   ├── components/             # Modular React components
│   │   ├── Hero/
│   │   │   └── HeroCanvas.tsx  # Three.js 3D WebGL canvas
│   │   ├── About.tsx           # Background, metrics, and education
│   │   ├── Achievements.tsx    # Hackathon and academic awards
│   │   ├── CertificatePreview.tsx # Modal credential viewer
│   │   ├── Contact.tsx         # Direct contact forms & social links
│   │   ├── Experience.tsx      # Industry internships & technical roles
│   │   ├── Footer.tsx          # Editorial footer
│   │   ├── Hero.tsx            # Main hero presentation
│   │   ├── Icons.tsx           # Unified SVG icon components
│   │   ├── JadeAssistant.tsx   # Interactive AI Portfolio Companion
│   │   ├── Navbar.tsx          # Navigation header & theme switcher
│   │   ├── Projects.tsx        # Project showcase grid
│   │   └── Skills.tsx          # Categorized technical competencies
│   ├── context/
│   │   └── ThemeContext.tsx    # Theme provider (Light / Dark)
│   ├── data/
│   │   └── portfolioData.ts    # Single source of truth for portfolio content
│   ├── lib/
│   │   └── utils.ts            # Classnames and utility helpers
│   ├── App.tsx                 # Root application component
│   ├── index.css               # Global styling & Tailwind utilities
│   └── main.tsx                # React DOM entry point
├── .env.example                # Example environment definitions
├── index.html                  # HTML entry point
├── package.json                # Project dependencies and npm scripts
├── tailwind.config.js          # Tailwind theme configurations
├── tsconfig.json               # TypeScript compiler options
└── vite.config.ts              # Vite bundler configuration
```

---

## ⚡ Quick Start & Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18+ recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Jagan-2406/My_Pov.git
   cd My_Pov
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to the local address output in your terminal (typically `http://localhost:5173`).

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Vite development server with HMR. |
| `npm run build` | Compiles TypeScript and builds production-optimized assets in `dist/`. |
| `npm run lint` | Runs Oxlint for ultra-fast codebase analysis. |
| `npm run preview` | Spins up a local server to preview the production build. |

---

## 🔐 Environment Configuration

The application works out of the box without mandatory external secrets. If you introduce private API keys (such as email service integrations or custom assistant endpoints):

1. Duplicate `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Populate any required `VITE_` prefixed variables in `.env`.
3. Note: `.env` is ignored by Git to protect sensitive credentials.

---

## 💼 Experience & Certifications

- **IBM** — Full-Stack Developer Intern *(Nov 2025 – Dec 2025)*
- **IBM / Naan Mudhalvan** — Business Analytics Intern *(Apr 2026 – May 2026)*
- **Microsoft Certified**: Power BI Data Analyst
- **Skill India / NPTEL**: Data Analytics with Python & Ethical Hacking
- **State Winner**: IBM Naan Mudhalvan Hackathon 2026 (₹25,000 cash grant)

---

## 📬 Connect with Jagan

- **GitHub**: [@Jagan-2406](https://github.com/Jagan-2406)
- **LinkedIn**: [linkedin.com/in/jagan2406](https://www.linkedin.com/in/jagan2406/)
- **X (Twitter)**: [@Jagan1529014](https://x.com/Jagan1529014)
- **Email**: [vasujagan382@gmail.com](mailto:vasujagan382@gmail.com)
- **WhatsApp**: [+91 9345591948](https://wa.me/919345591948)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE). Feel free to use the structure as inspiration for your own portfolio.
