# Google OpenID Connect setup

1. In Google Cloud, create an OAuth consent configuration and an OAuth client of type Web application. Set an authorized frontend origin such as http://localhost:3100 and an exact backend callback URI such as http://localhost:8100/auth/google/callback. Production uses the deployed HTTPS origins and callback.
2. In the private API environment set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI and WEB_URL. Apply the Phase 02A migration with approval, enable AUTH_V2_ENABLED, and use a database that has the new models. Allow the provider only in environments authorized to contact Google.
3. Start the applications with the configured hostnames. The Google control appears when the API reports availability. New users must accept terms on registration before creating an account through Google. Existing users sign in normally and link Google from Account. Matching email alone never links or grants a role.
4. Verify callback URL matching, an invalid state rejection, successful controlled signup and sign-in, existing-account linking, and the USER role. Production credentialed Google sign-in was not executed in Phase 02A.

[Google OpenID Connect documentation](https://developers.google.com/identity/openid-connect/openid-connect)
