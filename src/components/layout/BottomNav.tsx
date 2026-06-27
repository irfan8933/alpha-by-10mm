import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, BookOpen, LayoutDashboard, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useStore } from '../../store/useStore';

export default function BottomNav() {
  const location = useLocation();
  const { currentUser } = useStore();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Course', href: '/course/course-1', icon: BookOpen },
    ...(currentUser ? [{ name: 'Dash', href: '/dashboard', icon: LayoutDashboard }] : []),
    ...(currentUser?.role === 'admin' ? [{ name: 'Admin', href: '/admin', icon: Settings }] : []),
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex items-center justify-around z-50 h-16 pb-2 pt-1">
      <nav className="flex justify-around items-center w-full h-full relative">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'flex flex-col items-center justify-center w-full h-full relative z-10',
                isActive
                  ? 'text-indigo-600'
                  : 'text-slate-400 hover:text-slate-700'
              )}
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="flex flex-col items-center gap-1"
              >
                <Icon className={cn("w-6 h-6", isActive && "animate-pulse")} />
                <span className="text-[10px] font-bold">{item.name}</span>
              </motion.div>
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute top-0 w-8 h-1 bg-indigo-600 rounded-b-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
