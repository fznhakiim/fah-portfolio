# FAH. Portfolio | Creative Developer

A high-end, editorial-grade personal portfolio built with **Next.js 16** and **Tailwind CSS**. Designed for maximum visual impact and smooth user experience.

![Portfolio Preview](public/images/hero-interactive.png)

## ✨ Features

- **Pages**: Home, Work (with a page per project) and About, joined by an animated transition.
- **Stage** (`src/components/Stage.tsx`): Lives in the layout and drives the loader, the clickable 3D F, scroll effects, pointer and transitions from one animation frame.
- **Content** (`src/data/portfolio.ts`): Projects, email, links and numbers.
- 🚀 **Lightweight**: Static server components, with [Lenis](https://lenis.dev/) for smooth scrolling and no other animation library.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: Native CSS
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Deployment**: [Vercel](https://vercel.com/)

## 🚀 Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📦 Project Structure

- `src/app`: Main pages and global layouts.
- `src/components`: Reusable UI components (page frame, stage, gallery, animated letters).
- `src/data`: Centralized data management for portfolio content.
- `public/images`: Asset management.

## 📄 License

This project is personal. Feel free to use it as inspiration!

---

Created with ❤️ by **Fauzan Ashril Hakiim**
