import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Clock, Star, PlayCircle, Book } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function Home() {
  const { courses } = useStore();
  const course = courses[0]; // For Alpha English, there's primarily one main course

  const hasTimer = course.timerEnd && new Date(course.timerEnd) > new Date();

  return (
    <div className="space-y-12 pb-10">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative h-64 md:h-80 w-full bg-indigo-900 rounded-2xl overflow-hidden shadow-xl group"
      >
        <div className="absolute inset-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            src={course.bannerUrl} 
            alt="Course Banner" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 to-transparent z-10" />
        </div>
        
        <div className="relative z-20 p-8 md:p-12 flex flex-col justify-center h-full max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <span className="text-indigo-400 font-bold uppercase tracking-widest text-xs mb-2 block">
              New Exclusive Course By {course.teacher}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-2">
              {course.title}
            </h1>
            <p className="text-indigo-100 font-medium mb-6 max-w-2xl">
              {course.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Link 
                to={`/course/${course.id}`}
                className="w-full sm:w-auto px-6 py-3 bg-white text-indigo-900 font-bold rounded-xl hover:bg-indigo-50 transition-all hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2 group-hover:shadow-indigo-500/50"
              >
                <PlayCircle className="w-5 h-5" />
                Enroll Now
              </Link>
              
              <div className="flex items-center gap-2 text-white">
                <span className="text-2xl font-bold">৳ {course.price - (course.price * course.discount / 100)}</span>
                {course.discount > 0 && <span className="text-sm line-through text-indigo-300">৳ {course.price}</span>}
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-indigo-800 opacity-20 pointer-events-none transition-transform duration-1000 group-hover:translate-x-10"></div>
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl pointer-events-none transition-transform duration-1000 group-hover:scale-110"></div>
      </motion.section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: Book, title: "Comprehensive E-Books", desc: "Includes multiple downloadable e-books to supplement your vocabulary mastery." },
          { icon: PlayCircle, title: "Full Video Access", desc: "Get complete access to high-quality video lessons securely hosted on Google Drive." },
          { icon: Clock, title: "Lifetime Access", desc: "Learn at your own pace with lifetime access to all course materials and future updates." }
        ].map((feature, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center gap-2 text-indigo-600 mb-2 font-bold group-hover:text-indigo-700 transition-colors">
              <feature.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {feature.title}
            </div>
            <div className="text-xs text-slate-500 leading-relaxed">{feature.desc}</div>
          </motion.div>
        ))}
      </section>
      
      {/* Discount/Timer Call to Action */}
      {hasTimer && course.discount > 0 && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-red-500 to-pink-500 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-center justify-between"
        >
          <div>
            <h2 className="text-3xl font-bold mb-2">Special Offer! {course.discount}% OFF</h2>
            <p className="text-red-100">Enroll now before the timer runs out to secure your discount.</p>
          </div>
          <div className="mt-6 md:mt-0 bg-white/20 backdrop-blur-md px-6 py-4 rounded-2xl flex items-center gap-4">
            <Clock className="w-8 h-8 animate-pulse" />
            <div className="text-2xl font-mono font-bold">
              Ends {formatDistanceToNow(new Date(course.timerEnd!), { addSuffix: true })}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
