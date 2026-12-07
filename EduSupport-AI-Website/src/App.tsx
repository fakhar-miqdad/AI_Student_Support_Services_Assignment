import { useState } from 'react';
import { LayoutDashboard, Bot, Briefcase, HelpCircle, Info, Mail } from 'lucide-react';
import Layout, { type NavItem } from '@/components/Layout';
import Dashboard from '@/components/Dashboard';
import AcademicAssistant from '@/components/AcademicAssistant';
import CareerGuidance from '@/components/CareerGuidance';
import StudentHelpdesk from '@/components/StudentHelpdesk';
import About from '@/components/About';
import Contact from '@/components/Contact';

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'academic', label: 'Academic Assistant', icon: Bot },
  { id: 'career', label: 'Career Guidance', icon: Briefcase },
  { id: 'helpdesk', label: 'Student Helpdesk', icon: HelpCircle },
  { id: 'about', label: 'About Us', icon: Info },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'academic':
        return <AcademicAssistant />;
      case 'career':
        return <CareerGuidance />;
      case 'helpdesk':
        return <StudentHelpdesk />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Dashboard onNavigate={setActivePage} />;
    }
  };

  return (
    <Layout navItems={navItems} activePage={activePage} onNavigate={setActivePage}>
      {renderPage()}
    </Layout>
  );
}
