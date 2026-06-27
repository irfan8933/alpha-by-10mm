import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Settings, Users, CreditCard, BookOpen, Check, X, Upload, Edit3, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { currentUser, payments, courses, users, ebooks, updatePaymentStatus, updateCourse, addEbook, removeEbook } = useStore();
  const [activeTab, setActiveTab] = useState<'payments' | 'courses' | 'ebooks'>('payments');
  
  // Edit course state
  const course = courses[0];
  const [editCourse, setEditCourse] = useState(course);
  
  // Add ebook state
  const [newEbook, setNewEbook] = useState({ title: '', fileUrl: '' });

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      toast.error('Unauthorized access');
      navigate('/');
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== 'admin') return null;

  const handleSaveCourse = () => {
    updateCourse(editCourse);
    toast.success('Course updated successfully');
  };

  const handleAddEbook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEbook.title || !newEbook.fileUrl) return toast.error('Fill all fields');
    
    addEbook({
      id: 'ebook-' + Date.now(),
      courseId: course.id,
      title: newEbook.title,
      fileUrl: newEbook.fileUrl
    });
    setNewEbook({ title: '', fileUrl: '' });
    toast.success('E-book added');
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="bg-indigo-900 text-white rounded-2xl p-6 shadow-sm overflow-hidden relative">
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <Settings className="w-8 h-8 opacity-80" />
            <h1 className="text-2xl font-bold">Admin Console</h1>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={() => setActiveTab('payments')}
              className={`p-4 rounded-xl text-left transition-colors border ${activeTab === 'payments' ? 'bg-white/10 border-white/20' : 'bg-transparent border-white/10 hover:bg-white/5'}`}
            >
              <div className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-1 flex items-center gap-2"><CreditCard className="w-4 h-4" /> Payments</div>
              <div className="text-2xl font-black">{payments.filter(p => p.status === 'pending').length} Pending</div>
            </button>
            <button 
              onClick={() => setActiveTab('courses')}
              className={`p-4 rounded-xl text-left transition-colors border ${activeTab === 'courses' ? 'bg-white/10 border-white/20' : 'bg-transparent border-white/10 hover:bg-white/5'}`}
            >
              <div className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-1 flex items-center gap-2"><BookOpen className="w-4 h-4" /> Course Settings</div>
              <div className="text-2xl font-black">Manage</div>
            </button>
            <button 
              onClick={() => setActiveTab('ebooks')}
              className={`p-4 rounded-xl text-left transition-colors border ${activeTab === 'ebooks' ? 'bg-white/10 border-white/20' : 'bg-transparent border-white/10 hover:bg-white/5'}`}
            >
              <div className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-1 flex items-center gap-2"><Upload className="w-4 h-4" /> E-Books</div>
              <div className="text-2xl font-black">{ebooks.length} Total</div>
            </button>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 min-h-[500px]">
        {activeTab === 'payments' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-2xl font-bold mb-6">Payment Approvals</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 text-[10px] uppercase tracking-widest">
                    <th className="py-4 font-bold">Student</th>
                    <th className="py-4 font-bold">TrxID</th>
                    <th className="py-4 font-bold">Amount</th>
                    <th className="py-4 font-bold">Status</th>
                    <th className="py-4 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {payments.slice().reverse().map(payment => {
                    const user = users.find(u => u.id === payment.userId);
                    return (
                      <tr key={payment.id} className="hover:bg-slate-50 transition-colors text-sm">
                        <td className="py-4">
                          <div className="font-bold text-slate-800">{user?.name || 'Unknown'}</div>
                          <div className="text-xs text-slate-500">{user?.email}</div>
                        </td>
                        <td className="py-4 font-mono text-slate-500">{payment.trxId}</td>
                        <td className="py-4 font-black tabular-nums">৳{payment.amount}</td>
                        <td className="py-4">
                          <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest ${
                            payment.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                            payment.status === 'rejected' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                            'bg-green-50 text-green-700 border border-green-200'
                          }`}>
                            {payment.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          {payment.status === 'pending' && (
                            <div className="flex justify-end gap-2">
                              <button 
                                onClick={() => {
                                  updatePaymentStatus(payment.id, 'completed');
                                  toast.success('Course unlocked for student!');
                                }}
                                className="p-2 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg transition-colors"
                                title="Approve & Unlock"
                              >
                                <Check className="w-5 h-5" />
                              </button>
                              <button 
                                onClick={() => {
                                  updatePaymentStatus(payment.id, 'rejected');
                                  toast.error('Payment rejected');
                                }}
                                className="p-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg transition-colors"
                                title="Reject"
                              >
                                <X className="w-5 h-5" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {payments.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-500">No payments found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'courses' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800">
              <Edit3 className="w-5 h-5" /> Edit Course Details
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Banner Image URL</label>
                <input 
                  type="text" 
                  value={editCourse.bannerUrl}
                  onChange={e => setEditCourse({...editCourse, bannerUrl: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Base Price (৳)</label>
                  <input 
                    type="number" 
                    value={editCourse.price}
                    onChange={e => setEditCourse({...editCourse, price: Number(e.target.value)})}
                    className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Discount (%)</label>
                  <input 
                    type="number" 
                    value={editCourse.discount}
                    onChange={e => setEditCourse({...editCourse, discount: Number(e.target.value)})}
                    className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Timer End Date</label>
                <input 
                  type="datetime-local" 
                  value={editCourse.timerEnd ? new Date(editCourse.timerEnd).toISOString().slice(0, 16) : ''}
                  onChange={e => setEditCourse({...editCourse, timerEnd: e.target.value ? new Date(e.target.value).toISOString() : null})}
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Google Drive Link (Videos)</label>
                <input 
                  type="url" 
                  value={editCourse.googleDriveLink || ''}
                  onChange={e => setEditCourse({...editCourse, googleDriveLink: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
                />
              </div>

              <button 
                onClick={handleSaveCourse}
                className="py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-sm uppercase tracking-widest transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </motion.div>
        )}

        {activeTab === 'ebooks' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-xl font-bold mb-6 text-slate-800">Manage E-Books</h2>
            
            <div className="bg-slate-50 p-6 rounded-2xl mb-8 border border-slate-200">
              <h3 className="font-bold text-sm text-slate-700 mb-4">Add New E-Book</h3>
              <form onSubmit={handleAddEbook} className="flex flex-col md:flex-row gap-4">
                <input 
                  type="text" 
                  placeholder="E-Book Title"
                  value={newEbook.title}
                  onChange={e => setNewEbook({...newEbook, title: e.target.value})}
                  className="flex-1 px-4 py-3 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
                />
                <input 
                  type="url" 
                  placeholder="File URL (PDF/Drive link)"
                  value={newEbook.fileUrl}
                  onChange={e => setNewEbook({...newEbook, fileUrl: e.target.value})}
                  className="flex-1 px-4 py-3 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
                />
                <button type="submit" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-sm uppercase tracking-widest transition-colors whitespace-nowrap">
                  Add E-Book
                </button>
              </form>
            </div>

            <div className="grid gap-3">
              {ebooks.map(ebook => (
                <div key={ebook.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:border-indigo-500 transition-colors group">
                  <div>
                    <div className="font-bold text-sm text-slate-800">{ebook.title}</div>
                    <div className="text-[10px] text-slate-400 truncate max-w-md mt-1">{ebook.fileUrl}</div>
                  </div>
                  <button 
                    onClick={() => {
                      removeEbook(ebook.id);
                      toast.success('E-book removed');
                    }}
                    className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
              {ebooks.length === 0 && (
                <div className="text-center text-slate-400 py-8 text-sm">No e-books uploaded yet.</div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
