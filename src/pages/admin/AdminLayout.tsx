import { useEffect, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { LayoutDashboard, Users, Activity, FileText, Gavel, FileEdit, LogOut, Loader2 } from 'lucide-react';

const ADMIN_LINKS = [
  { name: 'Übersicht', path: '/admin', icon: LayoutDashboard },
  { name: 'Leads', path: '/admin/leads', icon: Users },
  { name: 'Live-Daten', path: '/admin/live-daten', icon: Activity },
  { name: 'Monatsticker', path: '/admin/ticker', icon: FileText },
  { name: 'Urteilsradar', path: '/admin/urteile', icon: Gavel },
  { name: 'Blog', path: '/admin/blog', icon: FileEdit },
];

export default function AdminLayout() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && currentUser.email?.endsWith('@gbg-consulting.de')) {
        setUser(currentUser);
      } else {
        setUser(null);
        navigate('/admin/login');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-gbg-navy animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gbg-navy text-white flex flex-col fixed h-full z-10">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1 h-5 bg-gbg-magenta rounded-sm" />
            <span className="font-display font-bold text-lg">GBG Consulting</span>
          </div>
          <div className="text-white/50 text-xs font-bold uppercase tracking-widest pl-3">
            Admin-Bereich
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {ADMIN_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path || (link.path !== '/admin' && location.pathname.startsWith(link.path));
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => signOut(auth)}
            className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            Abmelden
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col h-full min-h-screen">
        <header className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h1 className="font-display font-bold text-xl text-gbg-navy capitalize">
              {location.pathname === '/admin' ? 'Dashboard Übersicht' : location.pathname.split('/').pop()?.replace('-', ' ')}
            </h1>
            <div className="text-sm text-gbg-gray">
              {new Date().toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
          <div className="text-sm font-medium text-gbg-navy bg-slate-100 px-4 py-2 rounded-full">
            {user.email}
          </div>
        </header>

        <div className="p-8 flex-1 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
