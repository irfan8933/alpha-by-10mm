import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, BookOpen, LayoutDashboard, Settings, LogIn, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useStore } from '../../store/useStore';
import { supabase } from '../../lib/supabase';
import { toast } from 'react-hot-toast';

export default function Sidebar() {
  const location = useLocation();
  const { currentUser, setCurrentUser } = useStore();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    toast.success('Logged out successfully');
  };

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Course', href: '/course/course-1', icon: BookOpen },
    ...(currentUser ? [{ name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard }] : []),
    ...(currentUser?.role === 'admin' ? [{ name: 'Admin', href: '/admin', icon: Settings }] : []),
  ];

  return (
    <div className="hidden md:flex flex-col w-64 h-screen bg-white border-r border-slate-200 sticky top-0 z-50">
      <div className="p-6 border-b border-slate-100">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:scale-105 transition-transform duration-300">α</div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-indigo-900 leading-none">Alpha</h1>
            <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase mt-1 block">by 10minitue school</span>
          </div>
        </Link>
      </div>
      <nav className="flex-1 py-6 px-4 space-y-1">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-2">Menu</div>
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link
                to={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all duration-200 group',
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-50'
                )}
              >
                <Icon className={cn(
                  "w-5 h-5 transition-transform group-hover:scale-110",
                  isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"
                )} />
                <span>{item.name}</span>
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className="absolute left-0 w-1 h-8 bg-indigo-600 rounded-r-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-100">
        {currentUser ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-indigo-200 overflow-hidden">
                <div className="w-full h-full bg-slate-300 flex items-center justify-center text-slate-500 text-xs">👤</div>
              </div>
              <div>
                <div className="text-sm font-bold text-slate-800">{currentUser.name}</div>
                <div className="text-[10px] text-slate-400 uppercase">{currentUser.role}</div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="flex items-center space-x-3 px-4 py-3 w-full text-left text-slate-600 hover:bg-slate-50 hover:text-indigo-600 rounded-xl transition-all duration-200 font-medium"
          >
            <LogIn className="w-5 h-5" />
            <span>Sign In</span>
          </Link>
        )}
      </div>
    </div>
  );
}
