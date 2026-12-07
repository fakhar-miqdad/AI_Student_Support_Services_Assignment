import { useEffect, useState } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface LayoutProps {
  navItems: NavItem[];
  activePage: string;
  onNavigate: (page: string) => void;
  children: React.ReactNode;
}

export default function Layout({ navItems, activePage, onNavigate, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [activePage]);

  const nav = (
    <nav className="flex flex-col gap-1 px-3" aria-label="Main navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = activePage === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
              active
                ? 'bg-navy-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-navy-50 hover:text-navy-900'
            }`}
          >
            <Icon className={`h-5 w-5 shrink-0 ${active ? 'text-sky-300' : 'text-navy-400'}`} />
            {item.label}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar (mobile) */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-navy-100 bg-white px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900">
            <GraduationCap className="h-5 w-5 text-sky-300" />
          </div>
          <span className="font-display text-lg font-bold text-navy-900">EduSupport AI</span>
        </div>
        <button
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="rounded-lg p-2 text-navy-900 hover:bg-navy-50"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {mobileOpen && (
        <div className="fixed inset-x-0 top-[61px] z-20 border-b border-navy-100 bg-white pb-3 pt-2 shadow-card lg:hidden">
          {nav}
        </div>
      )}

      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-navy-100 bg-white lg:flex">
        <div className="flex items-center gap-3 border-b border-navy-100 px-5 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900">
            <GraduationCap className="h-6 w-6 text-sky-300" />
          </div>
          <div>
            <p className="font-display text-lg font-bold leading-tight text-navy-900">EduSupport AI</p>
            <p className="text-xs text-slate-500">Student Support System</p>
          </div>
        </div>
        <div className="flex-1 py-4">{nav}</div>
        <div className="border-t border-navy-100 px-5 py-4">
          <p className="text-xs text-slate-500">Academic demo project</p>
          <p className="text-xs font-medium text-navy-700">Sample data only</p>
        </div>
      </aside>

      <main className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">{children}</div>
      </main>
    </div>
  );
}
