# Jean Pierre Huapaya — Portfolio

Personal portfolio built with Next.js 16, React 19, and Framer Motion. Features a terminal-inspired aesthetic, English/Spanish content, and a working contact form.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS v4, lucide-react icons
- **Animations:** Framer Motion
- **Email:** SMTP (nodemailer) to a self-hosted mailcow
- **Language:** TypeScript

## Features

- Matrix intro animation, once per session and skipped with reduced motion
- Sections: Hero, Skills, Currently learning, Experience, Projects, Contact
- Accessible project detail dialog
- English/Spanish content (`app/lib/translations.ts`)
- Contact form with server-side validation, honeypot and per-IP rate limit, sent over SMTP
- Content readable without JavaScript
- Open Graph image (`app/opengraph-image.png`, 1200×630)

## Getting Started

### Prerequisites

- Node.js 20+
- An SMTP mailbox to send the contact form from (production uses a send-only mailbox on the self-hosted mailcow)

### Environment

Create `.env.local` in the project root:

```env
SMTP_HOST=mail.jpierredev.tech
SMTP_PORT=465
SMTP_USER=noreply@jpierredev.tech
SMTP_PASS=your_mailbox_password
```

Port 465 uses implicit TLS; any other port must offer STARTTLS. `SMTP_USER` is also the From address, and messages are delivered to `jean@jpierredev.tech` with Reply-To set to the visitor. Without `SMTP_HOST`, `SMTP_USER` and `SMTP_PASS` the contact endpoint answers 500 with a generic message.

### Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
├── api/contact/        # Email API route (SMTP via nodemailer)
├── components/         # UI components & animations
├── contexts/           # Theme and language contexts
├── lib/                # Translations, contact form limits
├── globals.css
├── layout.tsx
├── opengraph-image.png
└── page.tsx
```

## Deployment

Pushing to `master` runs `.github/workflows/deploy.yml`, which connects to the VPS over SSH and builds a fresh copy in `.deploy-build/` into a per-release `.next-<timestamp>` directory. Only if the build succeeds does it move that directory next to the live app, record it in `current-dist` (read by `next.config.ts`, or `NEXT_DIST_DIR`), run `pm2 reload`, and delete older builds (no downtime while building).

The server needs `git`, `rsync`, Node.js and pm2, and the `SMTP_*` variables in `/var/www/landing-portfolio/.env.local`.

### GitHub secrets

| Secret        | Description                                                                 |
| ------------- | --------------------------------------------------------------------------- |
| `VPS_HOST`    | VPS hostname or IP                                                          |
| `VPS_USER`    | Non-root deploy user with access to `/var/www/landing-portfolio` and pm2    |
| `VPS_SSH_KEY` | Private SSH key for `VPS_USER`                                              |
| `SSH_PORT`    | Optional SSH port (defaults to 22)                                          |

> The contact rate limit is in memory, so it assumes a single pm2 instance. It reads the client IP from `X-Real-IP` first, so the reverse proxy must set it (nginx: `proxy_set_header X-Real-IP $remote_addr;`); otherwise every visitor shares the proxy's IP.
