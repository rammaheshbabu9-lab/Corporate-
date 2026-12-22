# NTITY

**One Identity. Every Opportunity.**

## Technology
- React + Vite + JavaScript
- Supabase Auth, PostgreSQL and private Storage
- Supabase Edge Function for secure resume access
- AWS Amplify Hosting
- QR Code generation

## 1. Configure frontend environment
Copy `.env.example` to `.env` for local development. Set:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY` (Supabase publishable key)
- `VITE_SITE_URL`

Never put the Supabase service-role/secret key in frontend code or GitHub.

## 2. Create database and storage
In Supabase > SQL Editor, create a new query, paste `supabase/schema.sql`, and run it.
This creates the profiles table, RLS policies, private `profile-assets` bucket and the access-checking SQL functions.

## 3. Deploy the secure resume function
The resume PDF stays in a **private** Storage bucket. The browser never receives the service-role key. The Edge Function checks whether the profile is public or whether the visitor supplied the member's separate Profile Password, then creates a short-lived signed PDF URL.

From a computer with Supabase CLI installed, run these commands from this project folder:

```bash
supabase login
supabase link --project-ref eaowxilhfzyukzetgqxo
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
supabase functions deploy resume-access --no-verify-jwt
```

Find the service-role/secret key in Supabase Project Settings > API Keys. Use it only in the `supabase secrets set` command. Do not paste it into `.env`, React code, GitHub, or Amplify variables. If using the Supabase dashboard's Edge Functions editor instead, create a function named `resume-access`, paste `supabase/functions/resume-access/index.ts`, and add `SUPABASE_SERVICE_ROLE_KEY` as a server-side function secret. `SUPABASE_URL` is supplied automatically by Supabase Edge Functions.

The function config is in `supabase/config.toml` and allows unauthenticated invocation because public QR visitors are not logged in. The function itself performs the access check before issuing any signed URL.

## 4. GitHub and AWS Amplify
Upload the contents of this folder to the root of a GitHub repository. In AWS Amplify choose Deploy from Git, connect the repository and select the `main` branch. Build settings are in `amplify.yml`.

In Amplify environment variables, add:
- `VITE_SUPABASE_URL` = your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` = your Supabase publishable key
- `VITE_SITE_URL` = your final Amplify app URL

Redeploy after adding/changing environment variables.

## 5. Amplify SPA rewrite
In Amplify Hosting > Rewrites and redirects, add:
- Source address: `</^[^.]+$/>`
- Target address: `/index.html`
- Type: `200 (Rewrite)`

This allows direct opening of profile routes such as `/u/username`.

## 6. How profile passwords work
- Each member creates their own separate **Profile Password** in NTITY > Settings.
- This is different from the account Login Password.
- Public profile ON: QR visitors can view the profile and resume without a profile password.
- Public profile OFF: QR visitors must enter the Profile Password created by that member. The resume function independently checks the same password before providing a temporary PDF link.
- Members can change or remove their Profile Password in Settings. Removing it switches their profile to public in the app; save the privacy setting after changes.

## Before public launch
This is a starter build, not a production security audit. Add rate limiting / abuse protection to password attempts, monitor Edge Function logs without logging passwords, add account recovery and deletion, and test public/private access using separate accounts and devices. Signed resume URLs expire after 90 seconds. Do not make the Storage bucket public.
