# Science with Lakshan — O/L Science Educational Platform

**Designed & Developed by RIXORA STUDIO**

Official full-stack web platform for **Lakshan Hettiarachchi** (`B.Sc. (Microbiology, Chemistry, Zoology), University of Sri Jayewardenepura`) — Sri Lankan Ordinary Level (O/L) Sinhala Medium Science classes.

## Features

- **Public Website**: Homepage with animated science visuals, About Teacher profile (using official teacher photographs), Physical Classes, Online Classes (Zoom), Promotional Class Posters & PDF Advertisement viewer, Class Timetable, Announcements, YouTube Videos, and Contact page (official WhatsApp `0770154169`).
- **Student Authentication**: Real Firebase Authentication (Google Sign-In + Email/Password login, registration, email verification, and password reset). Students cannot assign administrator roles.
- **Student Portal (`/student`)**: Registration status tracking, profile editing, weekly timetable, announcements, authorized PDF tutes library, recorded video lessons, protected Zoom links, and PayHere payment readiness status.
- **Admin Dashboard (`/admin`)**: Full CMS without editing source code — approve/reject registrations, manage student resource permissions, add/edit/delete classes (with optional one-click import from verified official posters), protected Zoom links, PDF tute uploads (Firebase Storage), recorded lessons, YouTube embeds, timetables, announcements, contact inquiries, and website branding/social links.
- **Hardened Security**: Role-based `firestore.rules` and `storage.rules` enforcing PII isolation, protected Zoom links and PDFs, immutable student approval flags, and server-timestamp integrity.

## 1. Local Setup

```bash
npm install
npm run dev
```

Recommended Node.js version: **Node 20 LTS or 22 LTS**.

## 2. Firebase Configuration

1. Copy `.env.example` to `.env` for external builds/deployments.
2. Fill in the `VITE_FIREBASE_*` public web configuration values from your Firebase Project Settings.
3. In Firebase Console → **Authentication → Sign-in method**:
   - **Google** sign-in works out of the box when provisioned via AI Studio.
   - To enable **Email/Password** student registration and password reset, toggle **Email/Password** ON in the Firebase Console.
4. Deploy security rules:
   - Firestore rules: `firestore.rules`
   - Storage rules: `storage.rules`
   - **Important**: Always review and test security rules before sharing the app broadly.

## 3. Configuring Administrator Access

- Primary administrator email is checked against verified `request.auth.token.email` (`email_verified == true`) in `firestore.rules` and `storage.rules`.
- To add additional teacher/admin accounts, create a document in Firestore collection `/admins/{firebaseAuthUid}` with `{ uid, email, displayName, createdAt }`.
- Never store service-account credentials in the repository or frontend code.

## 4. GitHub & Cloudflare Pages Deployment

1. Push this repository to GitHub (ensure `.env` and any secrets remain excluded via `.gitignore`).
2. Connect the repository in **Cloudflare Pages**:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: `20` or `22`
3. Add the `VITE_FIREBASE_*` environment variables in Cloudflare Pages → **Settings → Environment variables**.
4. Direct navigation to nested routes (`/about`, `/student`, `/admin`, etc.) works automatically via `wrangler.jsonc` (`assets.not_found_handling: "single-page-application"`) on Cloudflare Workers Static Assets, and natively on Cloudflare Pages (no `_redirects` catch-all rule is used, avoiding Cloudflare error `100324`).

## 5. PayHere Payment Gateway (Pending Integration)

Online payments are **not live** until merchant credentials are configured server-side.

1. Never place `PAYHERE_MERCHANT_SECRET` in `VITE_*` variables or frontend code.
2. Configure `PAYHERE_MERCHANT_ID`, `PAYHERE_MERCHANT_SECRET`, and `PAYHERE_SANDBOX` as **server-side secrets** in Cloudflare Pages.
3. Implement server-side `md5sig` verification inside a Cloudflare Pages Function (e.g., `/functions/api/payhere-notify.ts`) before updating a payment document status to `verified`.

## 6. Scripts & Verification

```bash
npm run build   # Production Vite build (output: dist/)
npm run lint    # TypeScript type check
npx tsx --test src/utils/validation.test.ts
```

---

© 2026 Science with Lakshan. All Rights Reserved.  
Designed & Developed by RIXORA STUDIO.
