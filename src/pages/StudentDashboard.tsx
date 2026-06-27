import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Clock, PlayCircle, Download, Book, ExternalLink, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { currentUser, payments, courses, ebooks } = useStore();

  useEffect(() => {
    if (!currentUser) {
      toast.error('Please login to view dashboard');
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  const userPayments = payments.filter(p => p.userId === currentUser.id);
  const hasPurchases = userPayments.length > 0;

  return (
    <div className="space-y-8 pb-12">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h1 className="text-2xl font-bold mb-1 text-slate-800">Welcome back, {currentUser.name}!</h1>
        <p className="text-slate-500 text-sm">Track your progress and access your learning materials here.</p>
      </div>

      {!hasPurchases ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
          <Book className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h2 className="text-lg font-bold text-slate-600 mb-2">No courses yet</h2>
          <p className="text-slate-500 mb-6 text-sm">Explore our catalog and start learning today!</p>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
          >
            Browse Courses
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-slate-800">Your Enrolled Courses</h2>
          <div className="grid gap-6">
            {userPayments.map(payment => {
              const course = courses.find(c => c.id === payment.courseId);
              if (!course) return null;
              
              const isPending = payment.status === 'pending';
              const isRejected = payment.status === 'rejected';
              
              return (
                <motion.div 
                  key={payment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col md:flex-row"
                >
                  <div className="w-full md:w-64 h-48 md:h-auto relative flex-shrink-0">
                    <img src={course.bannerUrl} alt={course.title} className="w-full h-full object-cover" />
                    {isPending && (
                      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm flex flex-col items-center justify-center text-white p-4 text-center">
                        <Clock className="w-8 h-8 mb-2 animate-pulse text-yellow-400" />
                        <span className="font-bold">Pending Verification</span>
                        <span className="text-xs text-slate-300 mt-1">Unlocks within 1 hour</span>
                      </div>
                    )}
                    {isRejected && (
                      <div className="absolute inset-0 bg-rose-900/80 backdrop-blur-sm flex flex-col items-center justify-center text-white p-4 text-center">
                        <span className="font-bold">Payment Rejected</span>
                        <span className="text-xs mt-1">Please contact support</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest ${
                          isPending ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                          isRejected ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                          'bg-green-50 text-green-700 border border-green-200'
                        }`}>
                          {payment.status}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono tracking-wider">TRX: {payment.trxId}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-slate-800">{course.title}</h3>
                      <p className="text-slate-500 text-sm mb-6 line-clamp-2">{course.description}</p>
                    </div>
                    
                    {!isPending && !isRejected ? (
                      <div className="space-y-4 border-t border-slate-100 pt-6">
                        <div className="flex flex-col sm:flex-row gap-4">
                          <a 
                            href={course.googleDriveLink || '#'} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex-1 bg-indigo-50 text-indigo-700 p-4 rounded-xl flex items-center justify-between hover:bg-indigo-100 transition-colors border border-indigo-100"
                          >
                            <div className="flex items-center gap-3">
                              <PlayCircle className="w-5 h-5" />
                              <span className="font-bold text-sm">Access Course Videos</span>
                            </div>
                            <ExternalLink className="w-4 h-4 opacity-50" />
                          </a>
                        </div>
                        
                        {ebooks.filter(e => e.courseId === course.id).length > 0 && (
                          <div className="mt-6">
                            <h4 className="font-bold text-sm mb-3 flex items-center gap-2 text-slate-700">
                              <Book className="w-4 h-4 text-slate-400" />
                              Course E-Books
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {ebooks.filter(e => e.courseId === course.id).map(ebook => (
                                <a 
                                  key={ebook.id}
                                  href={ebook.fileUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:border-indigo-500 transition-colors group bg-white shadow-sm"
                                >
                                  <div className="flex items-center gap-2">
                                    <div className="w-8 h-10 bg-indigo-50 rounded flex items-center justify-center text-indigo-500 text-[10px] font-bold">PDF</div>
                                    <span className="font-bold text-xs text-slate-700 truncate max-w-[120px]">{ebook.title}</span>
                                  </div>
                                  <Download className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 flex-shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-slate-500 bg-slate-50 border border-slate-100 p-4 rounded-xl">
                        <Lock className="w-4 h-4" />
                        <span className="text-xs font-medium">Course content will be unlocked once admin verifies your payment.</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
