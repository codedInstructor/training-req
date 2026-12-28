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
- `lib/submittedRequests.ts` – saves new requests in the browser (no database yet)
