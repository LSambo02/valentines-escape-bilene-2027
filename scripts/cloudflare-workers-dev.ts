// Local UI development bypasses D1 in app/api/leads/route.ts. This module only
// gives Vite a lightweight target for the production-only Cloudflare import.
export const env = {} as Cloudflare.Env;
