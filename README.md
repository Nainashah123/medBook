# MedBook — Doctor Appointment Platform Demo

A complete, production-ready Next.js 14 demo of a doctor-patient management platform — inspired by oladoc.com. Built by **Nexsys Technologies LLC** as a client portfolio demo.

## 🌟 What's Inside

- ✅ Beautiful, modern medical website (mint/teal aesthetic)
- ✅ Homepage with hero, specialties, top doctors, features
- ✅ Doctor listing page with filters
- ✅ Individual doctor detail page with booking widget
- ✅ Booking confirmation page
- ✅ "For Doctors" SaaS landing page
- ✅ About and Contact pages
- ✅ Fully responsive (mobile + tablet + desktop)
- ✅ SEO-optimized
- ✅ Zero database — pure static, perfect for Vercel

## 🚀 Deploy to Vercel (2 minutes)

### Option 1: One-click via GitHub (recommended)

1. Create a new GitHub repo and push this folder:
   ```bash
   git init
   git add .
   git commit -m "MedBook demo"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/medbook-demo.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repo → click **Deploy**
4. Done! You'll get a live URL like `https://medbook-demo.vercel.app`

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Done.

## 💻 Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, specialties, doctors |
| `/doctors` | Doctor listing with filters |
| `/doctor/[id]` | Doctor detail + booking page (8 doctor profiles) |
| `/appointment` | Booking confirmation success page |
| `/for-doctors` | SaaS landing page (myPractice equivalent) |
| `/about` | About page |
| `/contact` | Contact form |

## 🎨 Tech

- **Framework**: Next.js 14 (App Router)
- **UI**: React 18 + custom CSS
- **Icons**: Lucide React
- **Fonts**: Plus Jakarta Sans + Inter (Google Fonts)
- **Hosting**: Optimized for Vercel

## 📝 Notes for Client Presentation

This is a **demo portfolio site** showcasing what we can build. Highlights for client:

1. **Live URL after Vercel deploy** — shareable in seconds
2. **All 8 doctor profiles clickable** — each opens a full booking page
3. **Fully responsive** — show on mobile to impress
4. **Mobile-first booking flow** — date + time selection works visually
5. **Doctor SaaS dashboard preview** at `/for-doctors`

---

© 2026 Nexsys Technologies LLC. Built as a client demo.
