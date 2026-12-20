# Architecture: design rationale

Commands, conventions and architectural invariants live in `AGENTS.md`; schemas live in `lib/content/schema.ts`. This file only records design decisions and operational notes that cannot be read from the code.

## Why filesystem-driven content

The predecessor (`web-skill-lessons`) hard-coded a lesson array in `lib/lessons.ts`, so every new lesson required keeping a type, an array and a file name in sync in three places. Moving to filesystem layout plus frontmatter lets authors add content without touching code, which is the core rule: **adding content = adding a Markdown file under `content/`**.

The site is an explanatory reference, not a hands-on course. There is no enforced learning order between themes and no recommended audience.

## Public lessons and rendering mode

Some lessons are open to non-members as the entry point of the membership funnel (Issue #105): a visitor reads a public lesson in full, sees which other lessons are members-only (lock marks on the public listing pages), and is invited to join the community. Hence:

- Access is decided per lesson page instead of by a route-group layout. Public lessons and the listing pages never read cookies, so they are statically generated (good for search engines and share previews); members-only lessons call `getServerAuth()` and are rendered on demand.
- The default is members-only and the flag is not inherited, so forgetting to set it can only hide a page, never expose one.
- `proxy.ts` cannot be trusted to read `content/` at request time (the files are not guaranteed to be traced into its bundle), so it reads a generated, committed allow-list of public lesson paths (listing pages are recognised by path depth, so adding a theme or module needs no regeneration). A stale list is safe in both directions: a missing path only redirects to /login, and an extra path still meets the page-level check.
- Sign-in state shown in the header and the join call to action is read in the browser, which keeps public pages static.
- `content/_site.json` `membership.joinUrl` is the only call-to-action target (one destination keeps the funnel simple). Links get `utm_*` parameters, and clicks are sent to Vercel Web Analytics as the `join_cta_click` event (custom events need a Vercel Pro plan; page views work on every plan).
- Members-only lessons are `noindex`; the sitemap lists only the pages a visitor can read, built from the same `collectPublicLessons` as the proxy list.

## Supabase Redirect URLs

This service shares its Supabase project with the portal (`singularity-lab-portal`). If an OAuth `redirectTo` is not in the Redirect URLs allow-list, Supabase Auth discards it and falls back to the Site URL (the portal). When adding a new domain, add `https://<domain>/callback` to the Redirect URLs.
