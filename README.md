# Sarthak Meshram: portfolio and blog

Next.js 15 (App Router), TypeScript, Tailwind CSS, MDX.

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_EMAIL and NEXT_PUBLIC_SITE_URL
npm run dev
```

- Edit your details, stack and projects in `lib/site.ts`.
- Add posts as `.mdx` files in `content/blog` (frontmatter: title, date, summary, tags, published).
- Components in MDX: `<Callout title="..." type="note|tip|warning">`.

## Deploy to GitHub Pages

The site is a static export (`output: "export"`), so Pages can host it.

1. Create a repo named `<your-username>.github.io` (simplest: site lives at the root URL), push this project to `main`.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. (Optional) **Settings → Secrets and variables → Actions → Variables**: add `NEXT_PUBLIC_EMAIL`.
4. Push. `.github/workflows/deploy.yml` builds and deploys. Any other repo name works too; the workflow sets the base path automatically.

Local preview of the static build: `npm run build && npx serve out`.
