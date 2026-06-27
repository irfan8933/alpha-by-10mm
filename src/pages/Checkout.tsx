import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, currentUser, addPayment } = useStore();
  const [trxId, setTrxId] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [success, setSuccess] = useState(false);

  const course = courses.find(c => c.id === id) || courses[0];
  const discountedPrice = course.price - (course.price * (course.discount / 100));

  useEffect(() => {
    if (!currentUser) {
      toast.error('Please login to purchase the course.');
      navigate('/login');
    }
  }, [currentUser, navigate]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trxId.trim()) return toast.error('Please enter Transaction ID');
    
    setVerifying(true);
    
    // Simulate loading for 2 seconds
    setTimeout(() => {
      setVerifying(false);
      setSuccess(true);
      
      const newPayment = {
        id: 'pay-' + Date.now(),
        userId: currentUser!.id,
        courseId: course.id,
        trxId,
        status: 'pending' as const, // Admin needs to verify to unlock
        amount: discountedPrice,
        createdAt: new Date().toISOString()
      };
      addPayment(newPayment);
      
      // Auto redirect to dashboard after 3 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
      
    }, 2000);
  };

  if (!currentUser) return null;

  return (
    <div className="max-w-xl mx-auto py-10">
      <AnimatePresence mode="wait">
        {!success ? (
          <motion.div
            key="checkout-form"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="bg-white rounded-2xl p-0 shadow-sm border border-[#e2136e]/20 overflow-hidden"
          >
            <div className="bg-[#e2136e] p-5 flex justify-between items-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-xl pointer-events-none"></div>
              <div className="font-bold text-white uppercase text-sm tracking-widest flex items-center gap-2 z-10">
                <svg viewBox="0 0 500 500" className="w-6 h-6 fill-white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M197.68,143.76c-31.54,0-60.6,12.56-81.82,33.09l45.45,45.45c11.02-11.02,23.6-16.14,36.37-16.14c27.13,0,45.03,19.86,45.03,46.59v4.29c-6.84-1.92-14.39-2.91-22.37-2.91c-33.02,0-61.9,13.68-78.29,35.63c-15.65,20.97-20.08,47.9-12.02,73.19c7.98,25.07,26.54,44.75,50.32,53.37c20.31,7.36,44.6,7.57,67.73-0.27v0.01l41.6-41.6c-13.43,8.04-29.28,11.55-46.12,9.3c-23.77-3.18-42.54-21.72-46.36-45.31c-2.39-14.73,1.38-28.71,9.45-40.08c10.42-14.65,27.11-23.35,46.25-23.35c34.96,0,67.97,25.07,67.97,63.16c0,23.36-10.36,44.59-27.17,58.74l43.08,43.08c29.13-24.16,47.85-60.77,47.85-101.83C324.77,185.34,269.05,143.76,197.68,143.76z"/>
                </svg>
                bKash Payment
              </div>
              <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-xs font-bold text-white z-10">৳</div>
            </div>
            
            <div className="p-6 md:p-8 space-y-6">
              <div className="text-center mb-4">
                <p className="text-slate-500 text-sm">Send money to our bKash Personal account to purchase</p>
                <div className="font-medium text-slate-800 mt-2 truncate">{course.title}</div>
              </div>
              
              <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Send Money To</span>
                  <span className="font-black text-xl tracking-wider text-[#e2136e] tabular-nums">01881254309</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-200 pt-3 mt-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Total Amount</span>
                  <span className="text-2xl font-black text-slate-800 tabular-nums">৳{discountedPrice}</span>
                </div>
              </div>

              <form onSubmit={handleVerify} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Transaction ID</label>
                  <input 
                    type="text" 
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value.toUpperCase())}
                    placeholder="e.g. 8JD6G4KL2P"
                    className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#e2136e]/20 focus:border-[#e2136e] uppercase font-mono tracking-wider text-sm transition-all"
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={verifying || !trxId.trim()}
                  className="w-full py-4 bg-[#e2136e] hover:bg-[#d10f63] text-white rounded-xl font-black text-sm uppercase tracking-widest shadow-lg shadow-[#e2136e]/20 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:bg-[#e2136e] disabled:active:scale-100"
                >
                  {verifying ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Verifying Transaction...
                    </motion.div>
                  ) : (
                    <>
                      Verify Payment <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
                <p className="text-[10px] text-center text-slate-400 mt-4 uppercase tracking-widest">
                  Unlock content automatically within 60 minutes after verification.
                </p>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-10 shadow-sm border border-slate-100 text-center"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
              className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-100"
            >
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </motion.div>
            <h2 className="text-2xl font-black mb-4 text-slate-800">Payment Received!</h2>
            <p className="text-slate-500 mb-8 text-sm">
              Your TrxID <span className="font-mono font-bold text-slate-800 bg-slate-50 px-2 py-1 rounded">{trxId}</span> has been submitted. 
              The admin will verify and unlock your course within 1 hour.
            </p>
            <div className="flex items-center justify-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest">
              <Loader2 className="w-4 h-4 animate-spin" />
              Redirecting to Dashboard...
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
