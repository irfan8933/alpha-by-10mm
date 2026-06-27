import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      <Sidebar />
      <main className="flex-1 w-full relative overflow-y-auto overflow-x-hidden">
        {/* Mobile Header */}
        <div className="md:hidden bg-white/90 backdrop-blur-md sticky top-0 z-40 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">α</div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-indigo-900 leading-none block">
                Alpha
              </span>
              <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase block mt-0.5">by 10minitue school</span>
            </div>
          </div>
        </div>
        <div className="p-4 md:p-8 pb-24 md:pb-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
