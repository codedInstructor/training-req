# Training Requests

A platform where employees submit training requests to their manager. Available in English (`/en`) and Arabic (`/ar`).

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

- `app/[lang]` – screens
- `components` – reusable components
- `lib/dictionaries` – English and Arabic text
- `lib/requests.ts` – made-up sample data
- `lib/submittedRequests.ts` – saves and loads requests in the Supabase table `training_requests`
- `lib/courseData.ts` – loads courses from `courses` and saves registrations in `course_registrations`

Before you start the app, create `.env.local` with the values from your Supabase project:

```
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
```

## Accounts

- `proxy.ts` sends signed-out visitors to the sign-in screen.
- Supabase stores the email and password. The table `profiles` stores the name, department, date of birth and phone number.
- Signed-in users can read all requests, but only their own profile.
- In Supabase, switch off **Authentication > Sign In / Providers > Email > Confirm email**. New users can then sign in at once.

Use made-up data only.
