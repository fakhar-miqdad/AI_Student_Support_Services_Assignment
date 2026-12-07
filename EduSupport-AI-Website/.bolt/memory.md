# Project memory

## Product intent & audience

- **EduSupport AI** — full-stack college student support web app; BS Computer Science academic assignment (not a real university product).
- Audience: college students; usability and clarity are priorities.
- Core features: AI Academic Assistant (chat), AI Career Guidance (form → suggestions), AI Student Helpdesk (ask box, FAQ accordion, support request form). Plus Dashboard, About Us, Contact.
- Academic integrity constraints: only sample/demo student info; no fake university policies, real records, or invented official content; never claim AI is live unless it actually works — all AI answers carry a visible "Demo response" badge.

## Brand personality & voice

- Professional, approachable, student-friendly; honest about demo nature of AI features.
- Concise, helpful tone in UI copy and demo AI responses.

## Visual design & UX direction

- Modern university dashboard: white background, navy blue primary + light blue accents; navy hero banner on dashboard.
- Simple navigation sidebar; collapses to mobile menu on small screens; responsive across desktop/tablet/mobile.
- Professional typography; attractive feature cards with Lucide icons (three clickable cards on dashboard).
- Chat UX includes quick-topic buttons and typing animation; FAQ uses a searchable accordion; forms show confirmation messages and error handling.
- No routing library — page switching is state-based in `App.tsx`.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, lucide-react; JSX; `@/` path alias to `src/` (per `.bolt/prompt`); no extra UI/icon packages installed.
- Support requests and contact messages persist to a **Supabase** table (created via migration); app uses Supabase when configured, otherwise falls back to a clearly labeled local fallback (no keys found in shell).
- All AI behavior is deterministic demo logic in a dedicated module producing realistic labeled responses; no paid APIs.
- Build, typecheck, and RLS/security check on the new table all pass. One accidental break to the FAQ array syntax was caught and fixed.
- Code intentionally kept organized and readable for academic review.

## Open questions & assumptions

- Real AI API integration is not connected; if added later, "Demo response" badges should be removed only for genuinely working features.
- Supabase credentials not present in shell — persistence path may need keys/config depending on deployment.
- Backend/database beyond the Supabase table not required yet; support-request data has no admin viewing surface.
- Exact auth needs (e.g., student login) undecided; current app assumes anonymous single-user demo usage.