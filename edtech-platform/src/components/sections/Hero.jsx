import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Users, BookOpen, Sparkles, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-[#0a0a0a] transition-colors duration-300 pt-24 lg:pt-32 pb-20 lg:pb-28 antialiased">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 dark:bg-blue-900/20 blur-3xl mix-blend-multiply dark:mix-blend-lighten"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[40%] rounded-full bg-indigo-400/10 dark:bg-indigo-900/20 blur-3xl mix-blend-multiply dark:mix-blend-lighten"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 bg-white dark:bg-white/5 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-full font-medium text-sm shadow-sm mb-8">
              <Star className="text-yellow-500" fill="currentColor" size={16} />
              <span className="tracking-wide">India's Trusted English Academy</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white">
              Speak English <br className="hidden md:block" />
              With <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Absolute Confidence.</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl font-light">
              Master spoken English, grammar, and communication skills through <strong className="font-semibold text-slate-800 dark:text-slate-200">live interactive classes</strong> guided by industry-expert mentors.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4">
              {/* <Link
                to="/book-demo"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-1"
              >
                Book Your Free Demo
                <ArrowRight size={20} />
              </Link> */}
              <button className="bg-white dark:bg-white/5 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white px-8 py-4 rounded-full font-semibold hover:bg-slate-50 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                Explore Courses
              </button>
            </div>

            {/* Stats Section with sleek dividers */}
            <div className="mt-14 flex items-center gap-8 md:gap-12 border-t border-slate-200 dark:border-slate-800 pt-8">
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-1">
                  6<span className="text-blue-600">+</span>
                </h2>
                <p className="text-sm font-medium text-slate-500 mt-1 uppercase tracking-wider">Years of Expertise in Teaching</p>
              </div>
              
              <div className="w-px h-12 bg-slate-200 dark:bg-slate-800 hidden sm:block"></div>
              
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-1">
                  4.9<span className="text-yellow-500 text-2xl">★</span>
                </h2>
                <p className="text-sm font-medium text-slate-500 mt-1 uppercase tracking-wider">Average Rating</p>
              </div>

              <div className="w-px h-12 bg-slate-200 dark:bg-slate-800 hidden sm:block"></div>
              
              <div className="hidden sm:block">
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  100<span className="text-blue-600">%</span>
                </h2>
                <p className="text-sm font-medium text-slate-500 mt-1 uppercase tracking-wider">Live Sessions</p>
              </div>
            </div>
          </motion.div>

          {/* Right Floating Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-2xl p-8 md:p-10 w-full max-w-md relative">
              
              {/* Badge Over Card */}
              <div className="absolute -top-5 -right-5 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform rotate-12">
                <Sparkles size={24} />
              </div>

              <div className="space-y-8">
                
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-100 dark:border-blue-800">
                    <Users size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Expert Live Mentorship</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 leading-relaxed">
                      Small batch sizes ensuring personal attention from certified tutor.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-100 dark:border-indigo-800">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Practical Curriculum</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 leading-relaxed">
                      Daily speaking practice, mock interviews, and real-world conversation drills.
                    </p>
                  </div>
                </div>

                {/* Highlight CTA Box inside Card */}
                <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-950 text-white p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
                  
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    Start Learning Today
                  </h3>
                  <ul className="mt-4 space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle2 size={16} className="text-blue-400" /> Free skill assessment
                    </li>
                    <li className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle2 size={16} className="text-blue-400" /> Customized study plan
                    </li>
                  </ul>

                  <Link
                    to="/book-demo"
                    className="w-full inline-flex justify-center items-center bg-white text-slate-900 hover:bg-slate-50 px-5 py-3 rounded-xl font-semibold transition-colors"
                  >
                    Reserve Free Demo
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}