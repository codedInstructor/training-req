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
- `lib/requests.ts` – what a request looks like and its statuses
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
- The sign-in token is in an `HttpOnly` cookie, which the app uses. A copy of the access token is in localStorage as `access_token`. Page scripts can read this copy, and the app does not use it.
- Everyone who signs up is an employee. Employees read only their own requests and profile, and can withdraw a pending request.
- A manager reads all requests and approves or rejects pending ones. Managers do not submit requests.
- The database enforces these rules. To make someone a manager, set `role` to `manager` in their `profiles` row in Supabase.
- Profile photos are in the private Supabase bucket `profile-photos`, as `<user id>/photo`. Only the owner and managers can open a photo, through `/photos/<user id>`. The browser cuts photos to a small square before it sends them.
- Withdrawn requests stay in the table. Requests are only deleted when a user deletes their account.
- In Supabase, switch off **Authentication > Sign In / Providers > Email > Confirm email**. New users can then sign in at once.

Use made-up data only.
