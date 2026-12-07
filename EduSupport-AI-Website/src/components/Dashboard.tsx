import { ArrowRight, Bot, Briefcase, HelpCircle, MessageSquare } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

const features = [
  {
    id: 'academic',
    icon: Bot,
    title: 'AI Academic Assistant',
    description:
      'Ask academic questions, get explanations of difficult subjects, and build study plans for exams \u2014 all in a friendly chat.',
    action: 'Open the assistant',
  },
  {
    id: 'career',
    icon: Briefcase,
    title: 'AI Career Guidance',
    description:
      'Enter your degree, interests and skills to receive career suggestions, skill development advice and interview tips.',
    action: 'Get career guidance',
  },
  {
    id: 'helpdesk',
    icon: HelpCircle,
    title: 'AI Student Helpdesk',
    description:
      'Get answers about admissions, fees, scholarships and campus services, then submit a support request if you need more.',
    action: 'Visit the helpdesk',
  },
];

export default function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div>
      {/* Hero */}
      <section className="overflow-hidden rounded-2xl bg-navy-950 px-6 py-12 text-white sm:px-10 sm:py-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-navy-700 bg-navy-900 px-3 py-1 text-xs font-semibold text-sky-300">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          AI-powered student support
        </span>
        <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          Welcome to EduSupport AI
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-100 sm:text-lg">
          EduSupport AI is your one-stop college support companion. It brings together an academic
          assistant that explains difficult subjects, career guidance that maps your skills to real
          opportunities, and a helpdesk for everyday campus questions \u2014 all in one simple
          dashboard built for students.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('academic')}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-sky-400 hover:shadow-card-hover"
          >
            Start with the Academic Assistant
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => onNavigate('helpdesk')}
            className="inline-flex items-center gap-2 rounded-lg border border-navy-700 bg-navy-900 px-5 py-3 text-sm font-semibold text-navy-100 transition-colors duration-200 hover:border-navy-600 hover:text-white"
          >
            Browse FAQs
          </button>
        </div>
      </section>

      {/* Feature cards */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-navy-900">What can EduSupport AI do?</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.id}
                className="group flex flex-col rounded-xl border border-navy-100 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 transition-colors duration-200 group-hover:bg-sky-500">
                  <Icon className="h-6 w-6 text-sky-600 transition-colors duration-200 group-hover:text-white" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-navy-900">{f.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{f.description}</p>
                <button
                  onClick={() => onNavigate(f.id)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 transition-colors duration-150 hover:text-sky-600"
                >
                  {f.action}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Demo notice */}
      <section className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-start gap-3">
          <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="text-sm font-semibold text-amber-900">About this demo</p>
            <p className="mt-1 text-sm leading-relaxed text-amber-800">
              This is an academic project. All AI features currently return
              <span className="font-semibold"> sample demo responses</span> &mdash; no live AI
              service is connected. All student information shown is sample data only.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
