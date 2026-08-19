# Istikhara Center — Frontend

Pure frontend hai (koi login/auth/database nahi) — Next.js 14 + TypeScript + Tailwind CSS. Baaki communication WhatsApp (0322 3693636) se ho gi, jaisa aapne bataya.

## Chalane ka tareeqa

```bash
npm install
npm run dev
```

Phir browser mein `http://localhost:3000` kholein. Internet connection zaroori hai kyunke Amiri aur Poppins fonts Google Fonts se load hoti hain (build/dev ke waqt).

Production build:

```bash
npm run build
npm run start
```

## Deploy kahan karein

Sabse aasan: [vercel.com](https://vercel.com) — GitHub repo connect karein, "Deploy" dabayein, free hosting mil jayegi (aapke doosre Next.js projects ki tarah).

## Aage kya karna hai (aap khud kar sakte hain, ek ek karke)

1. **Poster images** — `components/PosterGallery.tsx` mein har poster object mein `image` field add ho chuki hai; jab real photos mil jayein, unhe `public/posters/` mein daal kar wahan use karein. Abhi icon placeholders lagi hain.
2. **Testimonials** — `components/Testimonials.tsx` mein filhal *sample* reviews hain (sirf design dikhane ke liye). Launch se pehle inhe real, client ki ijazat se liye gaye reviews se replace kar lein — "Verified Consultation" badge sirf genuine reviews par lagayein, warna misleading lagega.
3. **Phone number** — agar number kabhi change ho, sirf ek jagah update karni hai: `lib/whatsapp.ts`. Poori site automatically update ho jayegi.
4. **Logo/branding** — abhi ek simple SVG star-mark logo hai `components/Navbar.tsx` mein; asal logo mil jaye to yahan replace kar dein.

## Folder structure

```
app/            → pages (page.tsx, layout.tsx, globals.css)
components/     → har section ka apna component
lib/whatsapp.ts → phone number aur WhatsApp links ek hi jagah
```

Ek kaam khatam ho, yaani frontend design pura ho jaye — is ke baad hi agla step (jaisa aapne kaha) shuru karein.
