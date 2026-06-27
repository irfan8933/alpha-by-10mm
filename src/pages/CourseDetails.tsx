import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Clock, ShieldCheck, PlayCircle, Book } from 'lucide-react';

export default function CourseDetails() {
  const { id } = useParams();
  const { courses, currentUser, payments } = useStore();
  const course = courses.find(c => c.id === id) || courses[0];

  const discountedPrice = course.price - (course.price * (course.discount / 100));

  const existingPayment = currentUser 
    ? payments.find(p => p.userId === currentUser.id && p.courseId === course.id && (p.status === 'completed' || p.status === 'pending'))
    : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8 pb-12"
    >
      <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-100 bg-white">
        <div className="h-64 md:h-96 w-full relative">
          <img src={course.bannerUrl} alt={course.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent flex items-end">
            <div className="p-8">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest mb-4 inline-block"
              >
                Best Seller
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl md:text-5xl font-black text-white tracking-tight"
              >
                {course.title}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-slate-300 mt-2 text-lg font-medium"
              >
                by {course.teacher}
              </motion.p>
            </div>
          </div>
        </div>
        
        <div className="p-8 flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-4 text-slate-800">About This Course</h2>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                {course.description}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-4 rounded-xl hover:shadow-md transition-shadow">
                <PlayCircle className="w-5 h-5 text-indigo-500" />
                <span className="font-bold text-sm text-slate-700">Full Video Course</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-4 rounded-xl hover:shadow-md transition-shadow">
                <Book className="w-5 h-5 text-indigo-500" />
                <span className="font-bold text-sm text-slate-700">E-Books</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-4 rounded-xl hover:shadow-md transition-shadow">
                <Clock className="w-5 h-5 text-indigo-500" />
                <span className="font-bold text-sm text-slate-700">Lifetime Access</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-4 rounded-xl hover:shadow-md transition-shadow">
                <ShieldCheck className="w-5 h-5 text-indigo-500" />
                <span className="font-bold text-sm text-slate-700">Secure Drive</span>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm sticky top-24">
              <div className="mb-4">
                {course.discount > 0 && (
                  <div className="text-[10px] text-rose-500 font-bold mb-1 uppercase tracking-widest animate-pulse">
                    {course.discount}% Discount Applied
                  </div>
                )}
                <div className="flex items-end gap-2 text-slate-800">
                  <span className="text-4xl font-black tabular-nums tracking-tighter">৳{discountedPrice}</span>
                  {course.discount > 0 && (
                    <span className="text-sm text-slate-400 line-through mb-1 font-medium">৳{course.price}</span>
                  )}
                </div>
              </div>
              
              {existingPayment ? (
                <div className="w-full text-center py-4 bg-slate-100 text-slate-500 font-bold rounded-xl cursor-not-allowed">
                  {existingPayment.status === 'pending' ? 'Verification Pending' : 'Already Purchased'}
                </div>
              ) : (
                <Link 
                  to={`/checkout/${course.id}`}
                  className="w-full block text-center py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-indigo-500/30 hover:scale-105 active:scale-95"
                >
                  Buy Now
                </Link>
              )}
              
              <p className="text-[10px] text-center text-slate-400 mt-4 uppercase tracking-wider">
                Payment via bKash. Secure manual verification.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
