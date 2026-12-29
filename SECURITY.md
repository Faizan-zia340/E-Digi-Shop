# E-Digi security setup

Client limits slow abuse but do not stop a determined bot. Real protection needs Firebase App Check enforcement and Firestore rules published in Firebase Console.

## App Check setup
1. Google reCAPTCHA Admin Console: create a reCAPTCHA v3 site for the production and preview domains.
2. Copy the site key. Keep the secret key only in Firebase Console.
3. Firebase Console, project my-apps-3c6a7, Build, App Check, Apps: register the web app with reCAPTCHA v3 and paste the secret key.
4. Vercel project settings, Environment Variables: add VITE_FIREBASE_APPCHECK_SITE_KEY with the site key, then redeploy.
5. Firebase Console, App Check, APIs: first monitor Firestore and Authentication traffic, confirm normal requests are verified, then enforce App Check for Cloud Firestore and Authentication.
6. Firebase Console, Firestore Database, Rules: publish firestore.rules from this repo after copying old user profile documents to document IDs equal to each Auth uid.

## Limits in code
Signup, login, forgot password, order and chatbot have client cooldowns. Signup blocks common disposable email domains and sends email verification. New accounts must verify email before ordering. Existing accounts without the verification flag are not blocked. Orders are limited to 20 products and 5 of each product. Honeypot, fast submit and webdriver checks guard account and order actions.

A human using a normal browser extension cannot be fully distinguished from a normal customer. App Check, verified email, Firestore rules and Firebase quotas are the server side controls.
