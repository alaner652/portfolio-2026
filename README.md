# alaner652-portfolio

Personal site. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, MDX. Deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

| Path | Holds |
| --- | --- |
| `src/app/[locale]/` | Pages (`zh` has no URL prefix, `en` is `/en`) |
| `src/components/` | `home`, `sections`, `layout`, `common`, `motion` |
| `src/constants/index.ts` | Projects, skills, links |
| `src/i18n/` | Copy for both languages |
| `src/content/blog/` | Posts: `<slug>.mdx` with `title`, `date`, `summary` |
| `src/content/projects/` | Case studies: `<slug>.mdx`, `<slug>.en.mdx`; each `##` is a section |
