# Paradigm Studio notes (BLOCKED: no authenticated session)
Date: 2026-12-09. Target: https://pcollab-demo-studio-209524490702.us-central1.run.app/
- Unauthenticated curl: HTTP 302 to accounts.google.com OAuth (Google Cloud IAP; response header x-goog-iap-generated-response: true).
- Headed Chrome (profiles ~/.config/google-chrome-cdp and -playwright contain only Preferences, no cookies) landed on "Sign in - Google Accounts / Sign in to continue to Google Cloud" email prompt. Screenshot: /tmp/paradigm-screens/00-landing.png
- No signed-in session available; per safety rules no credentials were entered. No Studio content was viewed. Nothing in this phase was observed.
