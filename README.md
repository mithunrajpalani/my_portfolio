# Modern Portfolio Website

A high-quality, immersive personal portfolio built with Next.js, Three.js, and Framer Motion. Featuring smooth animations, 3D backgrounds, and a centralized configuration system.

## 🚀 Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [Lenis](https://lenis.darkroom.engineering/) (Smooth Scroll)
- **3D Graphics**: [Three.js](https://threejs.org/) & [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🛠️ Setup Instructions

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18.x or later recommended).

### 2. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 3. Development Server
Run the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## ⚙️ How to Personalize

This portfolio is fully driven by a single configuration file. No need to touch component code!

Open [`src/config/portfolio.config.ts`](./src/config/portfolio.config.ts) to edit:
- **Personal Details**: Name, roles, bio, city.
- **Theme**: Change the `accentColor` variable to retheme the entire site instantly.
- **Skills**: Update technical, soft skills, and tools.
- **Projects**: Add your own project titles, descriptions, and links.
- **Social Links**: Update your GitHub, LinkedIn, and Twitter profiles.

## 📦 Deployment

### Vercel (Recommended)
The easiest way to deploy is to use the [Vercel Platform](https://vercel.com/new). Next.js projects work out of the box.

### General Build
To create an optimized production build:
```bash
npm run build
```
The output will be in the `.next` folder.

## ✨ Features
- **3D Hero Background**: Animated particle field using Three.js.
- **Smooth Scrolling**: Integrated Lenis for a premium feel.
- **Interactive Cards**: 3D tilt effects on project cards.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.
- **Custom Cursor**: Fluid trailing ring cursor.
- **Glassmorphism**: Modern frosted-glass aesthetic throughout.

---
Designed & built by Mithun Raj
