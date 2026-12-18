# Sign-in: email, Google, Microsoft, Apple

Gradify's sign-in screens show a provider's button only when the Supabase project has that provider switched on
(`authProviders()` in `kit/data/store.js` asks `/auth/v1/settings`). So the code is already in place; what remains is
setup in Google, Microsoft and Supabase. Nothing here needs a code change or a redeploy of the site.

## Microsoft (work, school and personal accounts)

1. In the Azure portal open **Microsoft Entra ID > App registrations > New registration**.
   - Name: Gradify. Supported account types: *Accounts in any organizational directory and personal Microsoft accounts*.
   - Redirect URI (type **Web**): `https://<your-project-ref>.supabase.co/auth/v1/callback`.
2. On the app's page copy the **Application (client) ID**. Under **Certificates & secrets** make a **client secret** and copy its **Value**
   (it is shown once; note its expiry date, because sign-in stops when it expires).
3. Under **Token configuration** add the optional claim `email` (ID token) so Supabase receives the address.
4. In the Supabase dashboard open **Authentication > Providers > Azure**, switch it on, paste the client ID and secret.
   For a school-only tenant set the Azure tenant URL to `https://login.microsoftonline.com/<tenant-id>`; leave it blank (common) for all accounts.
5. Check the redirect list under **Authentication > URL Configuration** includes the site's address.

Reload the sign-in screen: "Continue with Microsoft" appears by itself.

## Google

1. Google Cloud console > **APIs & Services > OAuth consent screen** (External), then **Credentials > Create OAuth client ID > Web application**.
2. Authorised redirect URI: `https://<your-project-ref>.supabase.co/auth/v1/callback`.
3. Paste the client ID and secret in Supabase under **Authentication > Providers > Google**.

## What to know

- Teachers who sign in with Microsoft or Google get the same account features as with an email link. If their school address matches an
  existing email account, Supabase links them only when the email is verified by the provider; check **Authentication > Settings** if you see duplicates.
- Gradify requests only the profile and email scopes. Student nicknames in classes never use these sign-ins.
- **SSO (phase 12)** for a whole school (SAML) is separate: it is a paid Supabase plan feature and is configured per school by Supabase's CLI, so it is not part of this.
