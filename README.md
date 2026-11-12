# daniels.cv

Daniel Keenan’s personal CV website. Built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, and Lucide icons. Light theme, responsive layout, locally hosted fonts, and a static production export.

## Run it

Requires Node.js 22.18 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Changes to the source appear automatically.

## Edit your CV

**Start with `src/content/cv.ts`.** It contains your name, contact details, availability, introduction, projects, education, experience, skills, and achievements. Comments at the top explain the few conventions. Add or remove items in the arrays to change the sections.

- **Contact:** update `email`, `phone`, and `links`. Set `phone` to an empty string to hide it.
- **Job search:** update `availability` and the introduction/contact wording when your situation changes.
- **Projects:** edit the `projects` array. The `visual` field accepts `"linklens"` or `"personal"`; decorative previews are in `src/components/project-visual.tsx`.
- **Downloadable CV:** replace `public/Daniel_Keenan_CV.pdf`. The PDF is separate from the website content and does not update automatically.
- **Colours and fonts:** edit the CSS variables in `src/app/globals.css`.
- **Layout:** edit `src/app/page.tsx`. Reusable buttons, badges, and separators live in `src/components/ui/`.
- **Page title and search description:** edit `src/app/layout.tsx`. Canonical URLs, sitemap, and social sharing use `cv.url` (currently `https://daniels.cv`).
- **Social sharing image:** generated from your content during every build by `scripts/generate-og.ts`.

There is no CMS, database, sign-in, analytics, or third-party font request. Project details use native HTML disclosure elements. The mobile menu and copy-email button are the only custom client interactions.

## Build and check

```sh
npm run typecheck
npm run build
npm start
```

`npm run build` generates the sharing image and exports the finished site to `out/`. `npm start` serves that export at http://localhost:3000, so build first. You can also use the browser’s Print command for a compact version of the webpage; the Download CV button always downloads the supplied PDF.

## Hosting and deployments

- **Website:** https://daniels.cv
- **GitHub:** https://github.com/dk-e/daniels-cv (private repository)
- **Vercel project:** `daniels-cv` in `dan’s projects`
- **Production branch:** `main`

Vercel is connected to the GitHub repository. Push changes to `main` to build and deploy the updated website automatically. `vercel.json` declares Next.js, `npm ci`, and `npm run build`. Vercel detects the Next.js static export automatically; local builds also produce an `out/` directory.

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
src/components/site-header.tsx  Desktop navigation and mobile menu
src/components/copy-email.tsx   Copy button with success/error feedback
src/components/project-visual.tsx  Decorative project illustrations
src/components/ui/             shadcn/ui components
public/Daniel_Keenan_CV.pdf     Original downloadable CV
scripts/generate-og.ts          Social sharing image generator
```

## Optional browser checks

A production smoke check covers responsive widths, navigation, project details, the PDF download, clipboard feedback, and automated WCAG accessibility checks.

```sh
npx playwright install chromium
npm run build
npm start
# In another terminal:
npm run verify
```

Screenshots are saved to the ignored `.tmp/` directory. Use `CV_TEST_URL` to check another local URL and `CV_BROWSER_EXECUTABLE` to use an existing Chromium executable.
