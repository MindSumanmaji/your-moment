import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Settings, LogOut, Menu, X, Gift, Image as ImageIcon, Package } from 'lucide-react';
import { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../../config/firebase';

export default function AdminLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    signOut(auth);
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Global Rewards', path: '/rewards', icon: Gift },
    { name: 'Template Pricing', path: '/templates', icon: ImageIcon },
    { name: 'Wishbit Packs', path: '/packs', icon: Package },
  ];

  return (
    <div className="h-screen bg-[#030303] text-white selection:bg-fuchsia-500/30 font-sans flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-50 bg-[#030303]/90 backdrop-blur-xl border-b border-white/[0.05] px-6 py-4 flex items-center justify-between">
        <h1 className="font-bold tracking-tight text-lg text-white/90">
          MC <span className="text-white/30 font-medium">Admin</span>
        </h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white/60">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-[#0a0a0a] border-r border-white/5 transform transition-transform duration-300 ease-in-out
        md:translate-x-0 md:static md:flex md:flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="hidden md:flex items-center gap-3 px-8 py-8">
          <h1 className="font-bold tracking-tight text-xl text-white/90">
            Moment Crafter <span className="block text-white/30 font-medium text-sm mt-1">Admin Portal</span>
          </h1>
        </div>

        <nav className="flex-1 px-4 pt-24 pb-8 md:py-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium
                ${isActive 
                  ? 'bg-white/10 text-white shadow-sm' 
                  : 'text-white/50 hover:bg-white/5 hover:text-white/90'}
              `}
            >
              <item.icon size={18} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/40 hover:bg-red-500/10 hover:text-red-400 transition-colors text-sm font-semibold uppercase tracking-wider"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-y-auto max-h-screen">
        <div className="p-6 md:p-10 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
      
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
