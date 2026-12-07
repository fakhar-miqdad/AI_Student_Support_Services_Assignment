import { useState } from 'react';
import { Briefcase, Lightbulb, MessageSquareText, Sparkles, Info } from 'lucide-react';
import { getCareerDemoPlan, type CareerPlan } from '@/lib/demoAI';

const emptyForm = { degree: '', interests: '', skills: '' };

export default function CareerGuidance() {
  const [form, setForm] = useState(emptyForm);
  const [plan, setPlan] = useState<CareerPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.degree.trim() || !form.interests.trim() || !form.skills.trim()) return;
    setLoading(true);
    setPlan(null);
    // Simulated processing delay so the demo feels like a live assistant.
    window.setTimeout(() => {
      setPlan(getCareerDemoPlan(form));
      setLoading(false);
    }, 700);
  };

  const inputClass =
    'w-full rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-colors duration-150 placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100';

  return (
    <div>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">AI Career Guidance</h1>
          <p className="mt-1 text-sm text-slate-600">
            Tell us about yourself and get career suggestions, skill advice and interview tips.
          </p>
        </div>
        <span className="demo-badge">
          <Info className="h-3.5 w-3.5" />
          Demo response
        </span>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="h-fit rounded-2xl border border-navy-100 bg-white p-6 shadow-card lg:col-span-2"
        >
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-sky-600" />
            <h2 className="font-display text-lg font-bold text-navy-900">Your profile</h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">Sample information only &mdash; nothing is published.</p>

          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="degree" className="mb-1.5 block text-sm font-medium text-navy-900">
                Degree / field of study
              </label>
              <input
                id="degree"
                value={form.degree}
                onChange={set('degree')}
                placeholder="e.g. BS Computer Science"
                className={inputClass}
                required
              />
            </div>
            <div>
              <label htmlFor="interests" className="mb-1.5 block text-sm font-medium text-navy-900">
                Interests
              </label>
              <textarea
                id="interests"
                value={form.interests}
                onChange={set('interests')}
                rows={3}
                placeholder="e.g. building web apps, machine learning, design"
                className={inputClass}
                required
              />
            </div>
            <div>
              <label htmlFor="skills" className="mb-1.5 block text-sm font-medium text-navy-900">
                Skills
              </label>
              <textarea
                id="skills"
                value={form.skills}
                onChange={set('skills')}
                rows={3}
                placeholder="e.g. Python, teamwork, problem solving"
                className={inputClass}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-navy-800 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {loading ? 'Analyzing your profile&hellip;' : 'Get career guidance'}
          </button>
        </form>

        {/* Results */}
        <div className="lg:col-span-3">
          {!plan && !loading && (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-navy-200 bg-white/60 p-8 text-center">
              <Lightbulb className="h-10 w-10 text-navy-200" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
                Fill in the form and your personalized career suggestions, skill development plan
                and interview tips will appear here.
              </p>
            </div>
          )}

          {loading && (
            <div className="flex h-full min-h-[320px] items-center justify-center rounded-2xl border border-navy-100 bg-white p-8">
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-navy-200 border-t-sky-500" />
                Preparing your demo career plan&hellip;
              </div>
            </div>
          )}

          {plan && (
            <div className="space-y-6">
              <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                <h2 className="font-display text-lg font-bold text-navy-900">Career suggestions</h2>
                <div className="mt-4 space-y-3">
                  {plan.suggestions.map((s) => (
                    <div
                      key={s.title}
                      className="rounded-xl border border-navy-100 bg-navy-50/50 p-4 transition-colors duration-150 hover:border-sky-200"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display font-bold text-navy-900">{s.title}</h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            s.match === 'Strong match'
                              ? 'bg-emerald-100 text-emerald-800'
                              : s.match === 'Good match'
                                ? 'bg-sky-100 text-sky-800'
                                : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {s.match}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.why}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Skill development recommendations
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {plan.skills.map((s) => (
                    <li key={s} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-500" />
                      {s}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                <div className="flex items-center gap-2">
                  <MessageSquareText className="h-5 w-5 text-sky-600" />
                  <h2 className="font-display text-lg font-bold text-navy-900">
                    Interview preparation tips
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {plan.interviewTips.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-navy-400" />
                      {t}
                    </li>
                  ))}
                </ul>
              </section>

              <p className="text-center text-xs text-slate-400">
                Demo response generated from sample rules &mdash; not career advice from a live AI service.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
