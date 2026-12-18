# daniels.cv

Daniel Keenan’s personal CV website. Built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, and Lucide icons. Section names sit beside a centered reading column on a white background, and both projects have a working demo on the page. The full original CV content prints on one A4 page.

## Run it

Requires Node.js 22.18 or newer.

```sh
bun install
bun run dev
```

Open http://localhost:3000. Changes to the source appear automatically.

## Edit your CV

**Start with `src/content/cv.ts`.** It contains your name, contact details, role, profile, projects, education, experience, skills, and achievements. Comments at the top explain the few conventions. Add or remove items in the arrays to change the sections.

- **Contact:** update `email`, `phone`, and `links`. Set `phone` to an empty string to hide it.
- **Profile:** edit `profile` to update the printed opening paragraph.
- **Opening line:** `intro` follows on from your name on the website. The longer `profile` is used in print and link previews.
- **Education, projects, experience, and achievements:** edit the matching arrays. Their order matches your PDF. On screen, projects show their `summary` and demo. Their `bullets` are used in print.
- **Education and employer logos:** add images to `public/logos/` and set `logo` on the entry to its `/logos/...` path.
- **Downloadable CV:** replace `public/Daniel_Keenan_CV.pdf`. The PDF is separate from the website content and does not update automatically.
- **Colours and fonts:** edit the CSS variables in `src/app/globals.css`.
- **Layout:** edit `src/app/page.tsx`. Reusable buttons, badges, and separators live in `src/components/ui/`.
- **Page title and search description:** edit `src/app/layout.tsx`. Canonical URLs, sitemap, and social sharing use `cv.url` (currently `https://daniels.cv`).
- **Social sharing image:** generated from your content during every build by `scripts/generate-og.ts`.

There is no CMS, database, sign-in, analytics, or third-party font request. The CV is a single document; links and PDF downloads work without JavaScript. The print button uses a text-only A4 layout.

## Build and check

```sh
bun run typecheck
bun run build
bun start
```

`bun run build` generates the sharing image and exports the finished site to `out/`. `bun start` serves that export at http://localhost:3000, so build first. Use the print button or the browser’s Print command for an A4 version of the webpage; the Download CV button always downloads the supplied PDF.

## Hosting and deployments

- **Website:** https://daniels.cv
- **GitHub:** https://github.com/dk-e/daniels-cv (private repository)
- **Vercel project:** `daniels-cv` in `dan’s projects`
- **Production branch:** `main`

Vercel is connected to the GitHub repository. Push changes to `main` to build and deploy the updated website automatically. `vercel.json` declares Next.js, `bun install --frozen-lockfile`, and `bun run build`. Vercel detects the Next.js static export automatically; local builds also produce an `out/` directory.

```sh
git add src/content/cv.ts
git commit -m "Update CV content"
git push
```

Replace the PDF separately when it changes, and include that file in your commit. Preview branches get their own Vercel deployments.

Cloudflare manages DNS for `daniels.cv` with `aliza.ns.cloudflare.com` and `arnold.ns.cloudflare.com`. The apex A records and `www` CNAME use the project-specific targets supplied by Vercel. They are DNS-only; Vercel handles HTTPS and hosting. `www.daniels.cv` redirects permanently to `daniels.cv`.

The original private Sites preview is independent of Vercel and is not part of the GitHub deployment pipeline. Its identity remains in `.openai/hosting.json`.

## Source map

```text
src/content/cv.ts               Your editable content
src/app/page.tsx                Page sections
src/app/layout.tsx              Metadata and fonts
src/app/globals.css             Theme and styles
src/components/print-button.tsx  Browser print action
src/components/link-checker.tsx  LinkLens demo (rules in src/lib/check-link.ts)
src/components/skyline/        Manchester skyline, copied from the dann.my repository
src/components/ui/             shadcn/ui components
public/Daniel_Keenan_CV.pdf     Original downloadable CV
scripts/generate-og.ts          Social sharing image generator
```

## Optional browser checks

A production smoke check covers the original CV content, section order, education and employer logos, responsive widths, PDF download, print action, a one-page A4 print layout, automated WCAG accessibility checks, and the light palette under either system preference. If you add enough content for a second printed page, update the page-count assertion in `scripts/verify.mjs`.

```sh
npx playwright install chromium
bun run build
bun start
# In another terminal:
bun run verify
```

Screenshots are saved to the ignored `.tmp/` directory. Use `CV_TEST_URL` to check another local URL and `CV_BROWSER_EXECUTABLE` to use an existing Chromium executable.

## Design references

The typeface, dotted leaders and skyline come from [dann.my](https://dann.my/). The education logos come from [Manchester Metropolitan University](https://www.mmu.ac.uk/about-us), [New College Pontefract](https://ncpontefract.ac.uk/), and [Crofton Academy](https://www.croftonacademy.org.uk/). The employer logos come from the company pages for [Eden Menswear](https://uk.linkedin.com/company/eden-menswear) and [Amico IT Services](https://uk.linkedin.com/company/amicoitservices).
