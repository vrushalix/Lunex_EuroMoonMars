# Newsletter setup

1. Run `supabase/schema.sql` in the Supabase SQL editor.
2. Copy `.env.example` to `.env.local` and set the Supabase, Resend, site URL, sender, and send secret values.
3. Start the site with `npm run dev`.
4. Send the current highlight issue with `POST /api/send-issue` and the `x-newsletter-secret` header.

The public form stores a pending subscriber and sends a confirmation link. Only a confirmed subscriber is included by `/api/send-issue`; every issue email contains an unsubscribe link.

The local content model uses `is_highlight: true` to select the current lead story. Keep that flag on only one article when publishing a new issue.
