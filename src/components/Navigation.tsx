import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, User, Mail } from 'lucide-react';

export function Navigation() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navItems = [
    { path: '/', icon: Home, label: 'Accueil' },
    { path: '/projets', icon: Briefcase, label: 'Projets' },
    { path: '/a-propos', icon: User, label: 'À propos' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
              <span className="text-white">MG</span>
            </div>
            <span className="bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
              Marie Portfolio
            </span>
          </Link>

          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                  isActive(item.path)
                    ? 'bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] text-white shadow-card'
                    : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
