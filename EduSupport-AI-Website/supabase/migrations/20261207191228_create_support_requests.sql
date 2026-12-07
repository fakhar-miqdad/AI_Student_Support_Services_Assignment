/*
# Create support_requests table (single-tenant, no auth)

1. Purpose
- Stores support requests submitted by students through the AI Student Helpdesk form.
- The app has no sign-in screen, so no user accounts or ownership columns are used.

2. New Tables
- `support_requests`
  - `id` (uuid, primary key, auto-generated)
  - `student_name` (text, not null) - name entered on the form
  - `email` (text, not null) - reply-to email entered on the form
  - `category` (text, not null) - one of: admissions, fees, scholarships, services, other
  - `subject` (text, not null) - short subject line
  - `message` (text, not null) - full request body
  - `status` (text, not null, default 'open') - demo workflow status: open | in_progress | resolved
  - `created_at` (timestamptz, defaults to now())

3. Security
- Enable RLS on `support_requests`.
- Grant SELECT, INSERT to `anon` + `authenticated` (no-auth demo app; data is intentionally shared for the assignment demo).
- Four separate policies: SELECT (USING true), INSERT (WITH CHECK true). No UPDATE/DELETE policies because the UI never edits or removes requests; grants exclude those verbs.

4. Notes
- Only sample/demo student information is stored. No real student records.
*/

CREATE TABLE IF NOT EXISTS support_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  email text NOT NULL,
  category text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'open',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE support_requests ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON support_requests TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view support requests" ON support_requests;
CREATE POLICY "Anyone can view support requests"
ON support_requests FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can submit support requests" ON support_requests;
CREATE POLICY "Anyone can submit support requests"
ON support_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
