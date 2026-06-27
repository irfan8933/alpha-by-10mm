import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  
  const navigate = useNavigate();
  const { setCurrentUser, addUser, users } = useStore();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        
        if (data.user) {
          const newUser = {
            id: data.user.id,
            email: data.user.email!,
            role: email === 'admin@gmail.com' ? 'admin' : 'student' as any,
            name: email.split('@')[0],
          };
          addUser(newUser);
          setCurrentUser(newUser);
          toast.success('Account created successfully!');
          navigate('/');
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        
        if (data.user) {
          let user = users.find(u => u.id === data.user.id);
          if (!user) {
            user = {
              id: data.user.id,
              email: data.user.email!,
              role: email === 'admin@gmail.com' ? 'admin' : 'student',
              name: email.split('@')[0],
            };
            addUser(user);
          }
          setCurrentUser(user);
          toast.success('Logged in successfully!');
          navigate('/');
        }
      }
    } catch (error: any) {
      toast.error(error.message || 'Authentication failed');
      
      // Fallback for demo if supabase isn't properly configured yet
      if (error.message.includes('fetch')) {
        toast.error('Supabase connection failed. Using local mock auth for demo.');
        const mockUser = {
          id: 'mock-user-' + Date.now(),
          email,
          role: email === 'admin@gmail.com' ? 'admin' : 'student' as any,
          name: email.split('@')[0],
        };
        addUser(mockUser);
        setCurrentUser(mockUser);
        navigate('/');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
      >
        <div className="text-center mb-8">
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
            className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold mx-auto mb-4 text-2xl shadow-lg shadow-indigo-200"
          >
            α
          </motion.div>
          <h1 className="text-3xl font-extrabold text-indigo-900 mb-1 tracking-tight">Alpha</h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">by 10minitue school</p>
          <p className="text-slate-500 text-sm mt-4">{isSignUp ? 'Create your student account' : 'Welcome back, Student!'}</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-5">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
              placeholder="student@example.com"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-sm uppercase tracking-widest transition-colors shadow-sm disabled:opacity-50 active:scale-[0.98]"
          >
            {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
          </button>
        </div>
        
        <div className="mt-8 p-4 bg-slate-50 rounded-xl text-xs text-slate-500 border border-slate-100">
          <p className="font-bold mb-1 text-slate-700">Demo Credentials:</p>
          <p>Admin: admin@gmail.com</p>
          <p>Password: admin</p>
        </div>
      </motion.div>
    </div>
  );
}
