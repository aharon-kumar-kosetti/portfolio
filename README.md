# Aharon Kumar Kosetti — portfolio

Use Node 24 and npm. From this folder run the following commands.
 
```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The public page works from the repository data without credentials. Verify a production build with the following commands.

```sh
npm run lint
npm run build
npm run preview
```

## Content and deployment

React 19, TypeScript, Vite 8, Tailwind CSS 4 and Lucide. Fonts are served locally from Fontsource. The original portrait files remain in place for search and social sharing. The public page loads a smaller WebP copy.

- Vercel still uses the Vite preset, npm run build, dist, the existing SPA rewrites and the same server function.
- The fallback profile, projects, experience and stack live in src/data.ts. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to use the existing portfolio_content row and protected editor at /admin. Sign in at /login. Never put a service role key in the browser. Keep the existing database and access rules.
- The two editorial features live in src/components/Work.tsx. A matching CMS project ID or repository URL overrides the feature copy. The remaining CMS projects appear under More projects. No migration is needed.
- [Saaradhi](https://github.com/aharon-kumar-kosetti/saaradhi) uses an illustrated phone mockup. The [tokenizer comparison](https://github.com/aharon-kumar-kosetti/bilingual-bpe-tokenizer) switches between the recorded examples in the README. It does not run a model. The percentages refer to validation data.
- The social section reads /api/social-stats on Vercel. The local Vite server has no serverless runtime and uses dated fallbacks for Instagram and YouTube. On 26 December 2026 the owner confirmed 665 Instagram followers, and the [YouTube About page](https://www.youtube.com/@AharonKosetti/about) reported 2,865 channel views. Live platform values override each fallback separately. GitHub followers are shown only when returned by the API. Optional server-only variables are YOUTUBE_API_KEY, INSTAGRAM_GRAPH_USER_ID, INSTAGRAM_GRAPH_ACCESS_TOKEN and INSTAGRAM_GRAPH_API_VERSION. Keep these out of the repository.

## Review checklist

Check the public root at 320, 390, 768 and 1440 pixels. Follow the primary action, compare the two weighting modes, expand a project and verify its links, open the résumé, and test contact copy. Verify Escape closes the phone menu, keyboard focus is visible, reduced motion disables transitions and signed-out visits to /admin lead to /login.

## Single-file preview

Run `npm run offline` after `npm ci` and open `Aharon-Portfolio-Final.html` in a browser. This public-page preview embeds the PDF, fonts and portrait and uses the repository data. It excludes live services and the admin panel. External destinations require a connection.

## Motion

The public site and offline preview use the same animation sequence on every connection. Motion responds to the system accessibility preference. Project illustrations animate when they enter view, and the portrait follows a mouse pointer without polling. The portfolio remains readable if animation APIs are unavailable.
