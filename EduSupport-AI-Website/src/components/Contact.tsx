import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { submitSupportRequest, supabase } from '@/lib/supabase';

const emptyForm = { student_name: '', email: '', category: 'other', subject: '', message: '' };

const categories = [
  { value: 'admissions', label: 'Admissions' },
  { value: 'fees', label: 'Fees & payments' },
  { value: 'scholarships', label: 'Scholarships' },
  { value: 'services', label: 'Campus services' },
  { value: 'other', label: 'Other' },
];

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const set = (key: keyof typeof emptyForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    try {
      if (supabase) {
        await submitSupportRequest(form);
      }
      setSubmitted(true);
      setForm(emptyForm);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-colors duration-150 placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100';

  return (
    <div>
      <header>
        <h1 className="font-display text-2xl font-bold text-navy-900">Contact</h1>
        <p className="mt-1 text-sm text-slate-600">
          Questions about the EduSupport AI project? Send a message.
        </p>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <section className="h-fit rounded-2xl border border-navy-100 bg-white p-6 shadow-card lg:col-span-2">
          <h2 className="font-display text-lg font-bold text-navy-900">Get in touch</h2>
          <div className="mt-5 space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100">
                <Mail className="h-5 w-5 text-sky-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900">Email</p>
                <p className="text-sm text-slate-600">support@edusupport-demo.example</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100">
                <Phone className="h-5 w-5 text-sky-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900">Office hours</p>
                <p className="text-sm text-slate-600">Sample details for the demo &mdash; not a real office.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100">
                <MapPin className="h-5 w-5 text-sky-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900">Location</p>
                <p className="text-sm text-slate-600">
                  Demo project only &mdash; no real campus address is listed.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-6 rounded-lg bg-navy-50 p-3 text-xs leading-relaxed text-slate-600">
            Messages sent here are saved as demo support requests using sample information only.
          </p>
        </section>

        <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card lg:col-span-3">
          <h2 className="font-display text-lg font-bold text-navy-900">Send a message</h2>

          {submitted && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-semibold text-emerald-900">Message sent</p>
                <p className="mt-0.5 text-sm text-emerald-800">
                  Thank you for reaching out! This demo does not send real email.
                </p>
              </div>
            </div>
          )}
          {submitError && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <p className="text-sm text-red-800">{submitError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-navy-900">
                  Your name
                </label>
                <input
                  id="c-name"
                  value={form.student_name}
                  onChange={set('student_name')}
                  placeholder="e.g. Alex Morgan"
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-navy-900">
                  Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="e.g. alex@college.edu"
                  className={inputClass}
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="c-category" className="mb-1.5 block text-sm font-medium text-navy-900">
                Topic
              </label>
              <select id="c-category" value={form.category} onChange={set('category')} className={inputClass}>
                {categories.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="c-subject" className="mb-1.5 block text-sm font-medium text-navy-900">
                Subject
              </label>
              <input
                id="c-subject"
                value={form.subject}
                onChange={set('subject')}
                placeholder="Brief summary"
                className={inputClass}
                required
              />
            </div>
            <div>
              <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium text-navy-900">
                Message
              </label>
              <textarea
                id="c-message"
                value={form.message}
                onChange={set('message')}
                rows={5}
                placeholder="Write your message"
                className={inputClass}
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitting || !supabase}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Sending&hellip;' : 'Send message'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
