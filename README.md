<<<<<<< HEAD
# Interview IQ

## Local development

Use Node.js 24 and Yarn Classic (1.22.22).

```bash
yarn install --frozen-lockfile
yarn dev
```

Open [localhost:3000](http://localhost:3000). The home route currently shows the Next.js starter page.

## Project structure

| Folder | Purpose |
| --- | --- |
| `app/` | App Router pages, root layout, and shared providers |
| `mui-theme/` | MUI palette, component styles, and self-hosted Poppins fonts |
| `ui/` | Reusable UI primitives such as `CommonInput` |
| `api/` | Shared Axios client and a place for endpoint definitions and request functions |
| `styles/` | Global CSS imported by the root layout |
| `typescript/` | Shared types and interfaces |
| `json/lottie/` | Animation data imported by the application as needed |
| `public/` | Assets served directly by Next.js |

## API configuration

To use a separate backend, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_BASE_URL` to the backend's public URL. Next.js includes this value in the browser bundle at build time. Keep credentials in server-only environment variables. With the value unset, browser requests with a leading `/` use the current origin. Add endpoint paths and request functions when the backend contract is available.

## Checks

```bash
yarn lint
yarn typecheck
yarn build
```
=======
# interview-iq
>>>>>>> 30a7c1c7501a8575a68543ac8095b82f8782e138
