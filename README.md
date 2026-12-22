# mooZ

A video calling app: start instant meetings, schedule meetings, join by link, use a personal room and watch recordings.

## Tech stack

- **Framework:** Next.js 16 (App Router, server actions), React 19, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui
- **Authentication:** Clerk
- **Video:** Stream Video React SDK, with the Stream Node SDK for tokens

## Requirements

- Node.js 20.9 or newer, and npm
- Free accounts on [Clerk](https://clerk.com) and [Stream](https://getstream.io)

## Install and run locally

```bash
git clone <your-fork-url> mooz
cd mooz
npm ci
cp .env.example .env.local   # then fill in your own values
npm run dev
```

The app runs on http://localhost:3000.

## Environment variables

`.env.example` lists every variable the app needs, without values:

- Clerk: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `NEXT_PUBLIC_CLERK_SIGN_IN_URL`, `NEXT_PUBLIC_CLERK_SIGN_UP_URL`
- Stream: `NEXT_PUBLIC_STREAM_API_KEY`, `STREAM_SECRET_KEY`
- Site: `NEXT_PUBLIC_BASE_URL`

Keep real values in `.env.local` or in your host's settings. Every `.env` file except `.env.example` is git-ignored.

## Build

```bash
npm run build
npm start
```

## Deploy to your own host

mooZ needs a host that runs Next.js on a server (it signs Stream tokens with a server action, and Clerk protects its pages), so a static host such as GitHub Pages won't work. Vercel, Netlify, Render, Railway or any Node.js server will.

1. Import your fork into your host and add the environment variables above.
2. Set `NEXT_PUBLIC_BASE_URL` to your site's address, so meeting links point to it.

## Security

- Stream tokens are issued on the server, only to the signed-in user, and expire after one hour.
- `proxy.ts` sets a Content-Security-Policy through Clerk that allows Stream's servers, and `next.config.mjs` adds other security headers.
- The camera, microphone and screen sharing are allowed for the site's own pages only.

(Original tutorial project from: https://www.jsmastery.pro/)
