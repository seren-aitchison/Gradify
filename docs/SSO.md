# School single sign-on (SAML)

Teachers at a school can sign in with their school's own login (Microsoft Entra ID / Azure AD, Google Workspace, or any SAML 2.0 provider)
and are added to their school automatically. This is a licensed feature, done by hand for each school. None of the steps below has been
done or tested against a real school login: the code and database rules are tested, the Supabase and identity-provider setup is not.

## What you need first

- A Supabase plan that includes SAML SSO (Pro or above; check the current Supabase pricing page).
- The school has a running licence in Gradify (seats paid), because the domain can only be set while it runs.
- Someone at the school's IT who can create a SAML app in their identity provider.

## Steps for each school

1. **Check the domain is theirs.** Ask IT to confirm from their own admin account (or put a code in a DNS TXT record). Never take an admin's word from an email alone.
2. **Register the identity provider in Supabase** (Supabase CLI, project owner):
   ```bash
   supabase sso add --type saml --project-ref <ref> --metadata-url 'https://<their IdP metadata URL>' --domains school.sch.uk
   ```
   Give the school IT the values from `supabase sso show <provider-id>`: the ACS URL and Entity ID. Map the attribute `email` to the user's email address.
3. **Set the domain in Gradify:** sign in with an account listed in `billing_admins`, open the Billing desk (`#/classes/billing`), find the school under
   "School sign-in domains", type the same domain and save. (Without this step people can sign in but are not added to the school.)
4. **Test with one teacher.** On the welcome screen choose "Sign in with your school", type their school email, sign in at the school's page, then open Classes: the school appears.

## How the safeguards work

- Only Gradify staff set a domain (`school_set_sso`, billing admins), and public domains such as gmail.com are refused. A school admin cannot claim one.
- Someone is added only when their sign-in token says the sign-in came from a school provider (`sso:<id>`) and their email ends in the school's domain (`school_sso_join`). Email-link and Google sign-ins never join by domain.
- Joining respects the school's seat limit. If the licence lapses, new sign-ins stop joining (existing members and classes stay).
- Removing a teacher in Gradify does not stop them rejoining next time they sign in; take them off the school's login or clear the domain.

## Not built

Automatic removal when someone leaves the school's directory (SCIM), mapping groups to admin or co-teacher roles (everyone joins as a teacher; promote admins by hand), students signing in this way (they stay nickname-only), and roster sync.
