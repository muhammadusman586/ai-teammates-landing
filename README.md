# AI Teammates landing page

The public page for [AI Teammates](https://github.com/muhammadusman586/ai-teammates): AI teammates that each have a job and a cloud computer of their own.

![Landing page](docs/landing.png)

- **Landing page:** https://ai-teammates-landing.vercel.app
- **App:** https://ai-teammates-pi.vercel.app
- **App code:** https://github.com/muhammadusman586/ai-teammates

## Run it

```bash
npm install
npm run dev -- -p 3100
```

Open http://localhost:3100.

Both settings are optional and go in `.env.local`:

| Variable | What it does | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | Where the sign-up and sign-in links go | `http://localhost:3000` |
| `NEXT_PUBLIC_SITE_URL` | This page's address, used for social previews | `http://localhost:3100` |

## Check it

```bash
npm run typecheck
npm run lint
npm run build
```

Built with Next.js, Tailwind CSS, shadcn/ui and DiceBear. Merging to `main` deploys to Vercel.
