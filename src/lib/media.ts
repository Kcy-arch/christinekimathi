/**
 * Images live in `public/images/` so they are served by whichever host runs the
 * build (Lovable, Vercel, a custom domain) instead of a single vendor's CDN.
 */
export const asset = (file: string) => ({ url: `/images/${file}` });
