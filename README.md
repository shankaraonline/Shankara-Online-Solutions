# Shankara Online Solutions — Landing Page

## Motive & Purpose

This landing page is designed as a **client-facing capability showcase** for **Shankara Online Solutions**.

When speaking with clients, prospects, or partners, they should immediately see and understand **everything Shankara Online Solutions works on** in one clear, structured place — not just website development, but also our proprietary SaaS products, internal workflow tools, creative showcase platforms, and digital media vertical.

---

## What This Page Showcases

1. **Our Work & Ecosystem Overview** (`HeroSection`)
   - Introduces Shankara Online Solutions' end-to-end capabilities across web engineering, SaaS products, internal tools, and media.

2. **Website Development** (`WebDevelopmentSection`)
   - **WordPress Websites:** Built with **WordPress**, **Elementor**, **Astra Theme**, hosted on **Hostinger** and **cPanel**.
   - **Custom Full-Stack Websites & Apps:** Engineered with **React**, **Next.js**, **TypeScript**, **Node.js**, and **MongoDB**.

3. **Zensos** (`ZensosSection`)
   - *"Your Store. Your Link. Your Sales."*
   - Free plug-and-play e-commerce platform for small sellers with Phone OTP login, WhatsApp store sharing, UPI payments (QR & deep-link with screenshot verification), order tracking, and CSV sales reports.
   - **Tech Stack:** React 19, TypeScript, Tailwind CSS, Vite, Node.js, Express 5, MongoDB, Cloudflare R2.

4. **Connect Inside Out** (`ConnectInsideOutSection`)
   - Digital talk show & media vertical exploring the human journey, personal branding, authentic storytelling, and conscious leadership.

5. **Task Flow** (`TaskFlowSection`)
   - Internal workflow & monthly work scheduling system with 4-tier role-based access control (Superadmin, Admin, Employee, Client Portal).
   - **Architecture:** React (Bluehost), Node.js & Express.js (Render), MongoDB Atlas.

6. **WorkFrame** (`WorkFrameSection`)
   - Dynamic multi-media portfolio & creative showcase platform with drag-and-drop prioritization for Instagram Reels, YouTube Shorts, Websites, and Behance.
   - **Architecture:** React & Node.js/Express (Vercel), MongoDB Atlas, GitHub Actions CI/CD.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React

## Project Structure

```text
├── client/          # Frontend (React 19 + TypeScript + Tailwind CSS + Vite)
│   ├── public/      # Brand logos & section assets
│   └── src/         # Components, sections & styles
├── server/          # Backend (Node.js + Express 5 API)
│   └── src/         # Express server & inquiry routes
└── README.md
```

## Running Locally

### Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```

To create a production build:
```bash
cd client
npm run build
```

### Backend (`server/`)
```bash
cd server
npm install
npm run dev
```
