import { GraduationCap, Bot, Briefcase, HelpCircle, ShieldCheck, BookOpen } from 'lucide-react';

const goals = [
  {
    icon: Bot,
    title: 'Academic support',
    text: 'Give students a friendly place to get subject explanations and study planning help.',
  },
  {
    icon: Briefcase,
    title: 'Career readiness',
    text: 'Help students connect their degree, interests and skills to concrete career directions.',
  },
  {
    icon: HelpCircle,
    title: 'Faster answers',
    text: 'Reduce the hunt for information with a searchable FAQ and a simple request workflow.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest by design',
    text: 'Every AI answer is clearly labeled as a demo response \u2014 nothing pretends to be official.',
  },
];

export default function About() {
  return (
    <div>
      <header>
        <h1 className="font-display text-2xl font-bold text-navy-900">About Us</h1>
        <p className="mt-1 text-sm text-slate-600">What EduSupport AI is and why it was built.</p>
      </header>

      <section className="mt-6 rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
        <div className="flex items-start gap-4">
          <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 sm:flex">
            <GraduationCap className="h-6 w-6 text-sky-300" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-navy-900">Our mission</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              EduSupport AI is a student support concept built as a BS Computer Science academic
              assignment. Its goal is to show how an AI-powered companion could help college
              students with three everyday needs: understanding difficult subjects, planning a
              career, and getting quick answers to common campus questions.
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
              The project demonstrates a complete product flow \u2014 dashboard, chat assistant,
              guided forms, FAQ and contact pages \u2014 using modern web technology. It is not
              affiliated with any university, and all student information in it is sample data.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-xl font-bold text-navy-900">What we focus on</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {goals.map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.title}
                className="flex items-start gap-4 rounded-xl border border-navy-100 bg-white p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100">
                  <Icon className="h-5 w-5 text-sky-600" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-navy-900">{g.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{g.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-8 rounded-xl border border-sky-200 bg-sky-50 p-5">
        <div className="flex items-start gap-3">
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
          <div>
            <p className="text-sm font-semibold text-navy-900">Academic integrity note</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              This project was created for learning purposes. The AI features run on pre-written
              sample logic and are clearly labeled as demo responses. No real student records,
              official policies or invented institutional information are used anywhere in the app.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
