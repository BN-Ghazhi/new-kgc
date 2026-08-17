# Kingdom Grace Chapel — Website

A complete, modern, mobile-responsive Next.js website for Kingdom Grace Chapel, built with the App Router, TypeScript and Tailwind CSS.

## Project Overview

This is a full church website covering the homepage, About section, Leadership, Ministries directory and detail pages, Branches directory and detail pages, a searchable/filterable Sermon library, an Events calendar with registration, Watch Live, Giving, Prayer Request, Testimonies, "I'm New", Membership, Contact, Privacy Policy, Terms & Conditions, a custom 404 page, sitemap.xml, robots.txt and JSON-LD structured data (Church, Event, VideoObject/Sermon schemas).

The site now uses the church's official crest logo and verified slogan, vision, mission, contact details, full branch directory (7 verified locations), the Founder & General Overseer's full verified profile and official portrait, and verified YouTube/Facebook sermon archive links throughout (see `src/data/site.ts`, `src/data/branches.ts`, `src/data/leadership.ts`, and `src/data/sermons.ts`). No individual sermons have been verified yet, so the sermon library is intentionally empty and the Sermons page, homepage, and Watch Live page all direct visitors to the church's YouTube and Facebook archives instead. Remaining unverified content (other leaders' details, per-branch pastors/service times/phone numbers/emails/street addresses, branch photos, church history, giving/banking details) is still clearly marked `[Placeholder]` / "to be confirmed" and must be verified before launch — see "Placeholder Information Still Needed" below.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, React Hook Form + Zod.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Visit `http://localhost:3000`.

> **Note on fonts:** the site uses Google Fonts (Playfair Display, Inter) via `next/font/google`. This requires outbound internet access at build/dev time. If your network blocks `fonts.googleapis.com`, Next.js will automatically fall back to a system font — the site still works, just without the custom typefaces until fonts can be fetched.

## Production Build

```bash
npm run build
npm run start
```

## Linting

```bash
npm run lint
```

## How to Edit Church Details

All editable content lives in `src/data/`. Each file exports typed arrays or objects — edit the values directly; TypeScript will flag anything malformed.

| File | Controls |
|---|---|
| `src/data/site.ts` | Church name, tagline, General Overseer info, HQ address, contact placeholders, social links, service times |
| `src/data/navigation.ts` | Header menu, footer link groups |
| `src/data/leadership.ts` | Leadership roster (General Overseer, pastors, ministry/admin leaders) |
| `src/data/ministries.ts` | Ministry directory and detail-page content |
| `src/data/branches.ts` | Branch directory and detail-page content |
| `src/data/sermons.ts` | Sermon library |
| `src/data/events.ts` | Events calendar |
| `src/data/testimonies.ts` | Homepage testimony carousel |

Shared TypeScript interfaces for all the above are defined in `src/types/index.ts`.

## How to Add a Sermon

Open `src/data/sermons.ts` and add a new object to the `sermons` array following the `Sermon` type (id, slug, title, speaker, date, scripture, description, thumbnail, platform, and a verified `videoUrl`/`audioUrl`). The moment the array has at least one entry, the Sermons page, homepage, and sermon detail routes automatically switch from the "watch on YouTube/Facebook" gateway experience to the full searchable sermon library — no other file needs to change. Detailed instructions and a worked example are included as comments directly above the array. Only add a sermon once its title, speaker, date, scripture and video/audio URL have all been verified.

## How to Add an Event

Open `src/data/events.ts` and add a new object to the `events` array following the `ChurchEvent` type. The events listing and `/events/[slug]` detail page update automatically.

## How to Add a Branch

Open `src/data/branches.ts` and add a new object to the `branches` array following the `Branch` type. Set `region` to group it correctly in the region filter, and mark `isPlaceholderAddress: false` once the address is verified. To add an **international** branch, simply use a region name for that country — no code changes required.

## How to Replace Images

All images live in `public/images/`, organised by section (`hero/`, `leadership/`, `branches/`, `ministries/`, `sermons/`, `events/`). The project currently ships with generated placeholder SVGs so the site never depends on external image URLs.

To replace a placeholder:
1. Add your image file (JPEG/PNG/WebP recommended) to the relevant `public/images/...` folder.
2. Update the corresponding `image` / `photo` / `thumbnail` field in the matching `src/data/*.ts` file to point at the new file path (e.g. `/images/leadership/general-overseer.jpg`).

Images are served through `next/image` for automatic optimization, lazy loading and responsive sizing.

## How to Connect Forms to a Real Backend

All forms (Prayer Request, Contact, New Member, Event Registration, Testimony, Newsletter) currently submit to mock server actions in `src/lib/actions.ts`. Each function logs the submission and returns a success message after a simulated delay — replace the body of each function with a real integration. The file contains inline comments and a worked example for each of:

- **Formspree** — POST form data to your Formspree endpoint.
- **Resend** — email submissions to the church office using the Resend SDK.
- **Supabase** — insert submissions into a Postgres table via the Supabase JS client.
- **Firebase** — write documents to Firestore via the Admin SDK.

## Deploying to Vercel

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. In Vercel, click **New Project** and import the repository.
3. Framework preset: **Next.js** (auto-detected). No special build settings are required.
4. Add any backend environment variables (e.g. `RESEND_API_KEY`, Supabase keys) under **Project Settings → Environment Variables** once forms are connected to a real backend.
5. Deploy.

## Placeholder Information Still Needed

The following must be confirmed with church leadership before launch:

- Exact service times for every branch except the headquarters (branch-level `serviceTimes` are empty until verified; the headquarters schedule itself still shows "time to be confirmed")
- Street addresses for all branches other than the headquarters, plus per-branch phone numbers and email addresses (all `null` in `src/data/branches.ts` — the UI shows "to be confirmed" copy rather than inventing values)
- A Google Maps link for the Kwabenya branch (currently shows a disabled "Map Coming Soon" button, per instruction not to fabricate a link)
- Names, photos and biographies for all leadership roles other than the Founder & General Overseer (Assistant Leader, Senior Pastor, Branch Pastor, Ministry Leader, Administrative Leader — all still `[Placeholder Name]` in `src/data/leadership.ts`)
- Verified event records (the current events calendar is illustrative placeholder data)
- Giving details: mobile money, bank transfer and international giving instructions
- Church history and doctrinal statements (`/about/beliefs`, `/about/history`)
- Core values (the Vision & Mission page currently shows a clearly labelled placeholder notice for this section, pending verified content)
- A distinct WhatsApp number, if different from the main phone line (`+233 24 463 4135` is currently used for calls; WhatsApp still shows a placeholder)
- A verified "word of welcome" message from the General Overseer for the homepage (`churchInfo.generalOverseer.introMessage` remains a placeholder — the homepage now shows his verified short profile instead, so this field is currently unused but kept for future use)
- Individual verified sermon records with real video/audio URLs (the sermon library is intentionally empty — see "How to Add a Sermon" above)
- Real photography for every branch and ministry, and for leadership roles other than the Founder & General Overseer (currently generated SVG placeholders)
- Legal review of `/privacy` and `/terms`, which currently contain structural placeholders only

**Resolved in this update:** church name/abbreviation, official slogan, full vision statement, four mission statements, official crest logo, phone, email, postal address, Facebook/Instagram links, the full 7-branch directory, the Founder & General Overseer's complete verified profile, and verified YouTube/Facebook sermon archive links (replacing the previous placeholder sermon records) are all live throughout the site.

## A Note on Icons

`lucide-react` no longer ships brand/logo icons (Facebook, Instagram, YouTube, etc.) as of the version used here. A small set of custom, lightweight SVG icons for the social platforms this site uses lives in `src/components/ui/SocialIcons.tsx` — swap these for official brand assets if your organisation has specific brand-guideline requirements.

## A Note on the Logo

The official crest (`public/images/kingdom-grace-chapel-logo.png`) is used unmodified in the header, mobile navigation, footer, and Open Graph metadata via `next/image`.

The browser tab icon is a **simplified crop of that same crest**, so the tab still shows the church's own mark. The full logo is not used directly: its outer ring of text ("KINGDOM GRACE CHAPEL" / "TAKING THE GRACE TO THE WORLD") is unreadable at 16–32px and reduces the icon to a smudge. The favicon therefore crops to the inner emblem — the chapel, globe and eagle — and adds a solid magenta rim so the mark still reads as the crest at tab size.

These live in `src/app/` and are picked up automatically by Next.js's file conventions:

| File | Purpose |
| --- | --- |
| `favicon.ico` | Browser tab (16/32/48px) |
| `icon.png` | 192px — Android, PWA, high-DPI |
| `apple-icon.png` | 180px — iOS home screen (opaque, as iOS ignores transparency) |

Do **not** add an `icons` key to the `metadata` export in `layout.tsx`: an explicit entry overrides these files. A placeholder `icons.icon` pointing at a generic "KGC" SVG was previously why the tab showed a navy "KGC" square rather than the crest.

To regenerate them after the crest artwork changes, crop the logo to the inner emblem (radius ≈132 of the 512px source, centred) and export the three files above.

## Domain Used in Metadata

SEO metadata (`layout.tsx`), the sitemap and JSON-LD structured data currently reference a placeholder domain, `https://www.kingdomgracechapel.org`. Update the `siteUrl` constant in `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts` and `src/lib/structuredData.ts` once the real production domain is confirmed.

## Folder Structure

```
src/
  app/            Routes (App Router)
  components/
    layout/       Header, Footer, MobileMenu, AnnouncementBar, etc.
    home/          Homepage section components
    forms/         Reusable form components
    cards/          Card components (Sermon, Event, Branch, Ministry, Leader...)
    ui/            Primitives (Button, SectionHeading, Pagination, etc.)
  data/           Editable content — see table above
  lib/            Utilities and server actions
  types/          Shared TypeScript interfaces
public/
  images/         Section-organised image assets
  icons/          Favicon and icon assets
```
