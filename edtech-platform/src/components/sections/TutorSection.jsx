import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  ArrowRight,
  BadgeCheck,
  Globe,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";

export default function TutorSection() {
  return (
    <section
      id="tutors"
      className="relative py-24 lg:py-32 bg-white dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden antialiased"
    >
      {/* Decorative Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/40 dark:bg-blue-900/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[40%] rounded-full bg-indigo-100/40 dark:bg-indigo-900/10 blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <span className="h-px w-8 bg-blue-600/50"></span>
            <span className="text-blue-600 dark:text-blue-400 uppercase tracking-widest text-xs font-bold">
              Meet Your Mentor
            </span>
            <span className="h-px w-8 bg-blue-600/50"></span>
          </div>

          <h2 className="mt-4 text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Learn From An <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Expert</span>
          </h2>

          <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light">
            Every student deserves a mentor who not only teaches English, but delivers engaging, goal-focused instruction tailored to diverse learner needs.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center mt-20">

          {/* Left: Image & Badge */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 aspect-[4/5] shadow-2xl shadow-slate-200/20 dark:shadow-none group">
              
              {/* Subtle hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>

              {/* Replace this div with the actual trainer image tag */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 dark:text-slate-600">
                <GraduationCap size={80} strokeWidth={1} />
                <p className="mt-5 text-lg font-medium tracking-wide">
                  Vaishnavi's Portrait
                </p>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-8 -right-4 md:-right-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl z-20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h4 className="font-extrabold text-xl text-slate-900 dark:text-white">
                    TEFL
                  </h4>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Certification in Progress
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/30 px-4 py-2 rounded-full font-bold text-sm tracking-wide shadow-sm">
              <BadgeCheck size={18} />
              International English Instructor
            </span>

            <h3 className="mt-6 text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              Vaishnavi Sharma
            </h3>

            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400 font-light">
              An accomplished English Educator with a Master's degree in English Literature. Specializing in test preparation, academic writing, and comprehensive language development for students globally.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid sm:grid-cols-2 gap-5 mt-10">
              <div className="group rounded-2xl bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-800/80 p-6 shadow-sm hover:shadow-md transition-all duration-300">
                <Globe className="text-blue-600 dark:text-blue-400 mb-4 transition-transform group-hover:scale-110 group-hover:-rotate-3" size={28} />
                <h4 className="font-bold text-lg text-slate-900 dark:text-white">Global Reach</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Teaching students across USA, UAE, and the UK.</p>
              </div>

              <div className="group rounded-2xl bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-800/80 p-6 shadow-sm hover:shadow-md transition-all duration-300">
                <BookOpen className="text-indigo-600 dark:text-indigo-400 mb-4 transition-transform group-hover:scale-110 group-hover:rotate-3" size={28} />
                <h4 className="font-bold text-lg text-slate-900 dark:text-white">M.A. English</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Literature graduate from Aligarh Muslim University.</p>
              </div>
            </div>

            {/* Expertise Checklist */}
            <div className="mt-10">
              <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-5">Pedagogical Expertise</h4>
              <ul className="grid sm:grid-cols-2 gap-4">
                {[
                  "SAT, PSAT & ACT Prep",
                  "AP Language & Literature",
                  "Cambridge, IB & IGCSE",
                  "Academic & Creative Writing",
                  "Comprehensive Spoken English",
                  "CBSE & ICSE Curriculum",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 font-medium">
                    <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                    <span className="text-sm leading-tight mt-0.5">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-12 justify-center">
              <Link
                to="/book-demo"
                className="group relative flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-0.5 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Book a Demo Class
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              {/* <Link
                to="/tutor/vaishnavi-sharma"
                className="flex items-center justify-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white px-8 py-4 rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all hover:-translate-y-0.5"
              >
                View Full Profile
              </Link> */}
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}