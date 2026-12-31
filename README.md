# 📰 Threadline

A news site where anyone can read, every member can publish, and subscribers get premium stories.
Built with **Next.js 16** (App Router), **React 19**, **TypeScript** and **Tailwind CSS 4**.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

🌐 **Live site:** [threadline-neon.vercel.app](https://threadline-neon.vercel.app)  
🔌 **Backend:** [threadline-server](https://github.com/Hasnat-Sayed/threadline-server) (Express, Prisma, PostgreSQL)

| Home, dark theme | News, light theme |
| --- | --- |
| ![Threadline home page in dark theme](docs/screenshots/home-dark.jpg) | ![Threadline news list in light theme](docs/screenshots/news-light.jpg) |

---

## 📑 Table of Contents

- [Features](#-features)
- [Roles](#-roles)
- [Pages](#-pages)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Deployment (Vercel)](#-deployment-vercel)

---

## ✨ Features

**For readers**

- Search news, filter by topic or featured stories, sort and change pages. Everything stays in the URL, so a result can be shared.
- Article pages with reading time, views, related news and comments
- Topic pages, author pages and a "most read" list
- Dark and light theme, and layouts for phones and desktops

**For members**

- Write posts as draft, published or archived, and edit or delete them later
- Edit or delete your own comments from one page
- A notification bell for new comments on your posts
- Profile page with name, photo and bio
- Premium stories after subscribing with Stripe

**For admins**

- Dashboard with charts for posts, views, comments and topics
- Manage every post: search, change status, feature, edit or delete
- Approve or reject comments

---

## 👥 Roles

| | Guest | User | Author | Admin |
| --- | :---: | :---: | :---: | :---: |
| Read public news | ✅ | ✅ | ✅ | ✅ |
| Write posts and comments | | ✅ | ✅ | ✅ |
| Read and write premium posts (with a subscription) | | ✅ | ✅ | ✅ |
| Manage all posts, moderate comments | | | | ✅ |

`User` and `Author` can do the same things for now. Each role has its own dashboard address.

---

## 🗺 Pages

| Route | What it shows | Access |
| --- | --- | --- |
| `/` | Home page | Everyone |
| `/news`, `/news/[id]` | News list and article | Everyone |
| `/topics` | All topics | Everyone |
| `/authors/[id]` | Public posts of one author | Everyone |
| `/about` | About the site | Everyone |
| `/login`, `/register` | Sign in and sign up | Guests |
| `/payment` | Subscription plan | Logged in |
| `/premium`, `/premium/[id]` | Premium list and article | Active subscription |
| `/dashboard` | Overview, posts, comments, profile | User |
| `/author-dashboard` | Overview, posts, comments, profile | Author |
| `/admin-dashboard` | Charts, all posts, comment moderation, own content | Admin |

---

## 🧰 Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Actions, Cache Components) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| UI components | shadcn/ui on Radix UI, Lucide icons |
| Theme | next-themes |
| Messages | Sonner |
| Auth | JWT in HTTP-only cookies, checked in `proxy.ts` |
| Payments | Stripe Checkout, created by the backend |
| Package manager | pnpm |

The charts are plain HTML and CSS, so there is no chart library to load.

---

## 🚀 Getting Started

You need **Node.js 20.9 or newer**, **pnpm**, and a running
[backend](https://github.com/Hasnat-Sayed/threadline-server).

```bash
git clone https://github.com/Hasnat-Sayed/threadline-client.git
cd threadline-client
pnpm install
cp .env.example .env
```

Fill in `.env` (see the next section), then start the site:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the development server |
| `pnpm build` | Creates the production build |
| `pnpm start` | Runs the production build |
| `pnpm lint` | Checks the code with ESLint |

---

## 🔐 Environment Variables

| Variable | Description |
| --- | --- |
| `BACKEND_API_URL` | Address of the backend, e.g. `http://localhost:5000`. No `/` or space at the end |
| `JWT_ACCESS_SECRET` | Same value as in the backend |
| `JWT_REFRESH_SECRET` | Same value as in the backend |

All three are read only on the server and never reach the browser. If the JWT secrets differ from the
backend, logging in will seem to work, but the dashboards and other protected pages will not open.

---

## 🗂 Project Structure

```
threadline-client/
├── app/
│   ├── (authGroup)/          # Login and register
│   ├── (publicGroup)/        # Home, news, premium, topics, authors, about, payment
│   │   ├── _actions/         # Server functions that call the backend
│   │   └── _components/      # Components used only by these pages
│   ├── (dashboardGroup)/     # User, author and admin dashboards
│   │   ├── _actions/
│   │   ├── _components/      # Includes charts/
│   │   └── _config/          # Sidebar links for each role
│   ├── layout.tsx            # Theme, fonts and page titles
│   └── error.tsx, loading.tsx, not-found.tsx
├── components/ui/            # shadcn/ui components, shared/ has navbar and footer
├── hooks/                    # Search and filter through the URL
├── lib/                      # Types and small helpers
├── service/                  # Current user, tokens, notifications
├── utils/                    # JWT check
└── proxy.ts                  # Runs before every page: login, role and subscription checks
```

Folder names in brackets, such as `(publicGroup)`, only group files and are not part of the URL.

---

## 🔧 How It Works

**Opening a protected page**

```mermaid
flowchart LR
    A[Visitor opens a page] --> B{proxy.ts:<br/>valid token?}
    B -- No --> C[Login page]
    B -- Yes --> D{Right role?}
    D -- No --> E[Not found page]
    D -- Yes --> F{Premium page?}
    F -- No --> G[Show the page]
    F -- Yes --> H{Active<br/>subscription?}
    H -- No --> I[Payment page]
    H -- Yes --> G
```

Public pages skip these checks. When the access token expires, `proxy.ts` uses the refresh token to get a new one.

**Loading data**

- Server components call the backend, so tokens and the backend address stay on the server.
- Public news is cached for 5 minutes. Creating, editing or deleting a post clears that cache right away.
- Each part of a page loads inside its own `<Suspense>`, with a skeleton shaped like the real content.

---

## 🚢 Deployment (Vercel)

1. Import this repository at [vercel.com/new](https://vercel.com/new).
2. Add the three [environment variables](#-environment-variables), with the live backend address.
3. Deploy. Every push to `main` deploys again.
4. Set `APP_URL` in the backend to the new site address, then deploy the backend. Stripe sends people back to that address after payment.

---

<p align="center">Built by <a href="https://github.com/Hasnat-Sayed">@Hasnat-Sayed</a></p>
