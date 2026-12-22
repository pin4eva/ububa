# Deploying to Coolify

Both apps are TanStack Start apps that build to a standalone Node server. Each has its own `Dockerfile`, so deploy them as two separate Coolify applications from the same repository.

| | Website | Invoice generator |
|---|---|---|
| Base directory | `/frontend` | `/invoice` |
| Build pack | Dockerfile | Dockerfile |
| Dockerfile location | `/Dockerfile` | `/Dockerfile` |
| Ports exposes | `3000` | `3000` |
| Domain (example) | `https://ububa.org`, `https://www.ububa.org` | `https://invoice.ububa.org` |

## Steps (for each app)

1. In Coolify: **New resource → Application → your Git repository** (public repo, or the GitHub App for a private one).
2. Pick the branch to deploy, set **Build Pack** to `Dockerfile`, and set **Base Directory** as in the table.
3. Set **Ports Exposes** to `3000` and add the domain(s). Coolify issues the HTTPS certificate.
4. Add the environment variables below under **Environment Variables**. Mark secrets as such, and leave "Build Variable" unchecked, because they are read at runtime.
5. Deploy. The container has a built-in health check, so Coolify shows it as healthy once the server answers.

## Website environment variables (`frontend`)

The contact form emails every enquiry to `mail@ububa.org` through Brevo's transactional email API.

| Variable | Value |
|---|---|
| `BREVO_API_KEY` | your Brevo API key (Brevo → SMTP & API → API keys). Mark it as a secret. |
| `CONTACT_TO` | `mail@ububa.org` (where enquiries go) |
| `CONTACT_FROM` | `mail@ububa.org` (the sender address, see below) |

**Before the first enquiry, set up the sender in Brevo.** Brevo only sends from addresses it trusts. In Brevo → Senders, Domains & Dedicated IPs, either:
- **Authenticate the `ububa.org` domain** (recommended): Brevo gives you DKIM and DMARC DNS records to add. This stops enquiries landing in spam.
- or **add `mail@ububa.org` as a verified sender** by clicking the link Brevo emails to it.

If `BREVO_API_KEY` is missing or Brevo rejects a message, the form shows visitors your email address and WhatsApp link, and the reason is written to the server log in Coolify.

Every email has the visitor's address as **Reply-To**, so you can answer by replying.

## Invoice environment variables (`invoice`)

| Variable | Value |
|---|---|
| `BASIC_AUTH_USER` | a username |
| `BASIC_AUTH_PASSWORD` | a strong password |

When both are set, the browser asks for this username and password before showing the invoice generator. Leave them empty to make the app public. The invoice app also tells search engines not to index it.

## Run a production build locally

```bash
cd frontend   # or invoice
bun install --frozen-lockfile
bun run build
PORT=3000 node .output/server/index.mjs
```
