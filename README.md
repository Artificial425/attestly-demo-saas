# Helpdesk AI (Attestly demo: clean SaaS happy-path)

Fictional AI-assisted customer support helpdesk. Used as a clean
happy-path repository for testing [Attestly](https://attestly.dev) end
to end — every dependency carries a permissive license and there are
no policy violations or drift triggers in `main`.

## What Attestly should detect when you scan this repo

| Subprocessor | Reason | Source |
| --- | --- | --- |
| OpenAI | AI summarisation | `src/lib/ai.ts`, `package.json` |
| Anthropic | AI fallback | `src/lib/ai.ts`, `package.json` |
| Stripe | Payments | `src/lib/payments.ts` |
| Resend | Transactional email | `src/lib/email.ts` |
| Twilio | SMS verification codes | `src/lib/sms.ts` |
| AWS S3 | Attachment storage | `src/lib/storage.ts` |
| Clerk | Authentication | `src/app/layout.tsx` |
| Neon | Postgres database | `src/lib/db/schema.ts` (driver) |
| Sentry | Error monitoring | `src/lib/errors.ts` |
| PostHog | Product analytics | `src/lib/analytics.ts` |
| Vercel Analytics | Web analytics | `src/app/layout.tsx` |

Personal-data shapes the scanner should pick up structurally
(NOT from comments) on `users.ts`:

- `email`, `phoneNumber`, `ipAddress`, `dateOfBirth` → personal data
- `users.email_verified_at` → authentication metadata
- `customer_billing.tax_id` → financial identifier

## Document outputs to expect

- **AI Trust Center** — should list OpenAI + Anthropic, both with
  `human-in-the-loop = true` (we always show the AI summary to a human
  agent before sending), `risk_class = limited`. Data flows: ticket
  body → OpenAI/Anthropic → AI summary.
- **Privacy Policy** — categories: account info, ticket content,
  payment metadata. Subprocessors: full table from above.
- **DPA** — full Art. 28(3)(a)–(h). Sub-processor change clause should
  reference the Art. 28(2) objection window.
- **OSS Attribution** — every license should classify as
  `permissive` under the default license policy. No violations.
- **SOC 2 Readiness Pack** — only the `security` TSC by default.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in if you want to actually run
npm run dev
```

(The deps are real and pinned, but you don't need to actually run the
app for Attestly to scan it — the scanner only reads the source.)
