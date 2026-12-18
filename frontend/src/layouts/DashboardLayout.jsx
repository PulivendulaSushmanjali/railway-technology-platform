import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Activity,
  BookOpen,
  Cpu,
  GitCompare,
  Globe,
  Home,
  LogIn,
  LogOut,
  Map,
  Menu,
  MessageSquarePlus,
  Network,
  Rocket,
  ShieldCheck,
  TrainFront,
  X,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import FeedbackModal from '../components/FeedbackModal';

const NAV_ITEMS = [
  { to: '/', label: 'Overview Home', icon: Home, end: true },
  { to: '/technologies', label: 'Global Technologies', icon: Globe },
  { to: '/india-progress', label: 'India Progress', icon: TrainFront },
  { to: '/future', label: 'Future Innovations', icon: Rocket },
  { to: '/analytics', label: 'AI Rail Analytics', icon: Cpu },
  { to: '/digital-twin', label: 'Digital Twin', icon: Network },
  { to: '/compare', label: 'Tech Comparison', icon: GitCompare },
  { to: '/research', label: 'Research & Patents', icon: BookOpen },
  { to: '/admin', label: 'Admin Portal', icon: ShieldCheck },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-[#040b18] text-slate-100">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transform border-r border-cyan-500/15 bg-[#060f21]/95 backdrop-blur-xl transition-transform duration-200 lg:static lg:translate-x-0 flex flex-col ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-800/80">
          <Link to="/" className="flex items-center gap-3" onClick={() => setSidebarOpen(false)}>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <TrainFront className="h-5 w-5 text-slate-950" />
            </div>
            <div>
              <div className="font-display font-bold text-sm tracking-tight text-white">
                RAILTECH 2026
              </div>
              <div className="text-[11px] text-cyan-300/90">Smart Railway Platform</div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 shadow-inner'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800/80 space-y-3">
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(false);
              setFeedbackOpen(true);
            }}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition"
          >
            <MessageSquarePlus className="h-4 w-4" />
            Send Feedback
          </button>

          {user ? (
            <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                <p className="text-[11px] text-cyan-400 uppercase tracking-wider">{user.role}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg p-1.5 text-slate-400 hover:text-rose-300 hover:bg-slate-800 transition"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setSidebarOpen(false)}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 px-3 py-2 text-xs font-semibold text-slate-100 transition"
            >
              <LogIn className="h-4 w-4 text-cyan-400" />
              Sign In / Admin Login
            </Link>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-cyan-500/10 bg-[#040b18]/85 backdrop-blur-xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-lg border border-slate-700 p-2 text-slate-300 hover:text-white"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 truncate">
              <Activity className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
              <span className="truncate">
                Primary Source: <strong className="text-slate-200">Next-Generation Railway Systems</strong> PPT (2026)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/digital-twin"
              className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 transition"
            >
              <Map className="h-3.5 w-3.5 text-cyan-400" />
              Digital Twin Sim
            </Link>
            <Link
              to="/analytics"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition"
            >
              <Cpu className="h-3.5 w-3.5" />
              AI Analytics
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800/80 bg-[#050d1d] px-4 sm:px-6 lg:px-8 py-6 mt-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              <p className="font-semibold text-slate-200">
                Next-Generation Railway Systems: Innovations, Global Trends, and Future Prospects
              </p>
              <p className="mt-1">
                Presentation Team: <span className="text-cyan-300">Apoorva</span> ·{' '}
                <span className="text-cyan-300">Hymavathi Ambati</span> ·{' '}
                <span className="text-cyan-300">Lakshmi poojitha chenchu</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/technologies" className="hover:text-cyan-300 transition">
                Global Tech
              </Link>
              <Link to="/india-progress" className="hover:text-cyan-300 transition">
                India Progress
              </Link>
              <Link to="/research" className="hover:text-cyan-300 transition">
                Patents &amp; Research
              </Link>
              <button
                type="button"
                onClick={() => setFeedbackOpen(true)}
                className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
              >
                Feedback
              </button>
            </div>
          </div>
        </footer>
      </div>

      <FeedbackModal open={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </div>
  );
}
