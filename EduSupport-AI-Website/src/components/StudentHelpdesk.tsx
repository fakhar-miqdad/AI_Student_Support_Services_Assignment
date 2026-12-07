import { useState } from 'react';
import { ChevronDown, HelpCircle, Send, CheckCircle2, AlertCircle, Info, Search } from 'lucide-react';
import { getHelpdeskDemoResponse } from '@/lib/demoAI';
import { submitSupportRequest, supabase } from '@/lib/supabase';

const faqs = [
  {
    q: 'How do I apply for admission?',
    a: 'Admissions typically start with an online application form and your academic transcripts. Because this is a demo project with no official college data, please confirm exact dates and requirements with your college\u2019s official admissions office.',
  },
  {
    q: 'What payment options are available for tuition fees?',
    a: 'Most colleges offer a full per-term payment or an installment plan, and publish deadlines each term. This demo does not contain real fee information \u2014 contact your finance office for your exact statement and deadlines.',
  },
  {
    q: 'Which scholarships can students apply for?',
    a: 'Scholarships are usually awarded on merit or financial need and require a short application. For the list currently open at your college, check the official scholarship office or notice board.',
  },
  {
    q: 'How do I get access to the library and computer labs?',
    a: 'Library and lab access is normally arranged through the student services desk using your student ID card. Ask at the desk for your campus\u2019s specific process.',
  },
  {
    q: 'Who should I contact for technical problems with college services?',
    a: 'For campus WiFi, portals or accounts, the IT support desk is usually the right place to start. You can also submit a support request on this page to practice the workflow.',
  },
];

const categories = [
  { value: 'admissions', label: 'Admissions' },
  { value: 'fees', label: 'Fees & payments' },
  { value: 'scholarships', label: 'Scholarships' },
  { value: 'services', label: 'Campus services' },
  { value: 'other', label: 'Other' },
];

const emptyForm = { student_name: '', email: '', category: 'admissions', subject: '', message: '' };

export default function StudentHelpdesk() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [question, setQuestion] = useState('');
  const [demoAnswer, setDemoAnswer] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [faqFilter, setFaqFilter] = useState('');

  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(faqFilter.toLowerCase()) ||
      f.a.toLowerCase().includes(faqFilter.toLowerCase()),
  );

  const askDemo = (e: React.FormEvent) => {
    e.preventDefault();
    const text = question.trim();
    if (!text) return;
    setDemoAnswer(getHelpdeskDemoResponse(text).answer);
  };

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
      setSubmitError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-colors duration-150 placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100';

  return (
    <div>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">AI Student Helpdesk</h1>
          <p className="mt-1 text-sm text-slate-600">
            Answers about admissions, fees, scholarships and campus services.
          </p>
        </div>
        <span className="demo-badge">
          <Info className="h-3.5 w-3.5" />
          Demo response
        </span>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Ask the helpdesk */}
        <section className="h-fit rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-sky-600" />
            <h2 className="font-display text-lg font-bold text-navy-900">Ask the helpdesk</h2>
          </div>
          <form onSubmit={askDemo} className="mt-4 flex gap-2">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. How do scholarships work?"
              aria-label="Your question for the helpdesk"
              className={inputClass}
            />
            <button
              type="submit"
              disabled={!question.trim()}
              aria-label="Ask the helpdesk"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-navy-800 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
              Ask
            </button>
          </form>
          {demoAnswer && (
            <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4">
              <span className="demo-badge">Demo response</span>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{demoAnswer}</p>
            </div>
          )}
          {!demoAnswer && (
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Answers are generated from sample rules for this academic demo. For anything official,
              use the support request form.
            </p>
          )}
        </section>

        {/* Support request form */}
        <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
          <h2 className="font-display text-lg font-bold text-navy-900">Submit a support request</h2>
          <p className="mt-1 text-xs text-slate-500">
            {supabase
              ? 'Requests are saved to the demo database. Sample information only.'
              : 'Demo mode: the database is not connected, so requests cannot be saved right now.'}
          </p>

          {submitted && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-semibold text-emerald-900">Request submitted</p>
                <p className="mt-0.5 text-sm text-emerald-800">
                  Thank you! In a live system the support office would follow up by email. This is a
                  demo project.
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
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy-900">
                  Your name
                </label>
                <input
                  id="name"
                  value={form.student_name}
                  onChange={set('student_name')}
                  placeholder="e.g. Alex Morgan"
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy-900">
                  Email
                </label>
                <input
                  id="email"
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
              <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-navy-900">
                Category
              </label>
              <select id="category" value={form.category} onChange={set('category')} className={inputClass}>
                {categories.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-navy-900">
                Subject
              </label>
              <input
                id="subject"
                value={form.subject}
                onChange={set('subject')}
                placeholder="Brief summary of your request"
                className={inputClass}
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy-900">
                Message
              </label>
              <textarea
                id="message"
                value={form.message}
                onChange={set('message')}
                rows={4}
                placeholder="Describe your question or issue"
                className={inputClass}
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitting || !supabase}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Submitting&hellip;' : 'Submit request'}
            </button>
          </form>
        </section>

        {/* FAQs */}
        <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-navy-900">Common FAQs</h2>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={faqFilter}
                onChange={(e) => setFaqFilter(e.target.value)}
                placeholder="Search FAQs"
                aria-label="Search FAQs"
                className="w-56 rounded-lg border border-navy-200 py-2 pl-9 pr-3 text-sm outline-none transition-colors duration-150 placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
              />
            </div>
          </div>
          <div className="mt-4 divide-y divide-navy-100">
            {filteredFaqs.length === 0 && (
              <p className="py-4 text-sm text-slate-500">No FAQs match your search.</p>
            )}
            {filteredFaqs.map((f) => {
              const i = faqs.indexOf(f);
              const open = openFaq === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-navy-900">{f.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-navy-400 transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="pb-4 text-sm leading-relaxed text-slate-600">{f.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
