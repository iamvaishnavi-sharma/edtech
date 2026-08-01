import { motion } from "framer-motion";
import {
  Clock3,
  Users,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const courses = [
  {
    title: "Grade 1-4",
    level: "Foundational",
    duration: "Academic Year",
    gradient: "from-blue-600 to-cyan-500",
    iconColor: "text-blue-500",
    shadow: "hover:shadow-blue-500/10 hover:border-blue-500/30",
    description:
      "Build a strong foundation in reading, basic grammar, and phonics through fun, interactive learning.",
    features: [
      "Phonics & Spelling",
      "Basic Grammar Rules",
      "Vocabulary Building",
    ],
  },
  {
    title: "Grade 5-7",
    level: "Intermediate",
    duration: "Academic Year",
    gradient: "from-emerald-600 to-teal-400",
    iconColor: "text-emerald-500",
    shadow: "hover:shadow-emerald-500/10 hover:border-emerald-500/30",
    description:
      "Develop creative writing, reading comprehension, and structured communication skills for middle school.",
    features: [
      "Reading Comprehension",
      "Creative Writing",
      "Structured Discussions",
    ],
  },
  {
    title: "Grade 8-10",
    level: "Advanced",
    duration: "Academic Year",
    gradient: "from-amber-500 to-orange-400",
    iconColor: "text-amber-500",
    shadow: "hover:shadow-amber-500/10 hover:border-amber-500/30",
    description:
      "Master advanced grammar, essay writing, and critical thinking to prepare for high school success.",
    features: [
      "Advanced Grammar",
      "Essay & Thesis Writing",
      "Critical Analysis",
    ],
  },
  {
    title: "PSAT Prep",
    level: "Test Prep",
    duration: "8 Weeks",
    gradient: "from-purple-600 to-pink-500",
    iconColor: "text-purple-500",
    shadow: "hover:shadow-purple-500/10 hover:border-purple-500/30",
    description:
      "Early preparation for standardized testing focusing on foundational math and evidence-based reading.",
    features: [
      "Test-Taking Strategies",
      "Evidence-Based Reading",
      "Math Foundations",
    ],
  },
  {
    title: "SAT Prep",
    level: "Test Prep",
    duration: "12 Weeks",
    gradient: "from-rose-600 to-red-500",
    iconColor: "text-rose-500",
    shadow: "hover:shadow-rose-500/10 hover:border-rose-500/30",
    description:
      "Intensive training to maximize SAT scores through full-length practice tests and advanced problem-solving.",
    features: [
      "Full-Length Mock Exams",
      "Score Maximization",
      "Targeted Math/Verbal",
    ],
  },
  {
    title: "Spoken English",
    level: "All Levels",
    duration: "10 Weeks",
    gradient: "from-indigo-600 to-violet-500",
    iconColor: "text-indigo-500",
    shadow: "hover:shadow-indigo-500/10 hover:border-indigo-500/30",
    description:
      "Achieve native-like fluency, impeccable pronunciation, and unshakeable public speaking confidence.",
    features: [
      "Daily Conversations",
      "Accent Neutralization",
      "Public Speaking",
    ],
  },
  {
    title: "Personalised Learning",
    level: "1-on-1 Mentorship",
    duration: "Flexible",
    students: "Exclusive",
    gradient: "from-slate-800 to-slate-600 dark:from-slate-200 dark:to-slate-400",
    iconColor: "text-slate-800 dark:text-slate-200",
    shadow: "hover:shadow-slate-500/10 hover:border-slate-500/30",
    description:
      "A completely customized curriculum designed entirely around your specific goals, pace, and unique learning style.",
    features: [
      "Custom Curriculum",
      "Flexible Scheduling",
      "Dedicated Expert Mentor",
      "Weekly Progress Tracking",
    ],
    isWide: true,
  },
];

export default function Courses() {
  return (
    <section
      id="courses"
      className="relative py-24 lg:py-32 bg-slate-50 dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden antialiased"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[-5%] w-[30%] h-[30%] rounded-full bg-blue-200/20 dark:bg-blue-900/10 blur-[100px]"></div>
        <div className="absolute bottom-[20%] right-[-5%] w-[40%] h-[40%] rounded-full bg-indigo-200/20 dark:bg-indigo-900/10 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <span className="h-px w-8 bg-blue-600/50"></span>
            <span className="text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-widest text-xs">
              Our Programs
            </span>
            <span className="h-px w-8 bg-blue-600/50"></span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Choose Your <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Learning Path
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light">
            Structured, high-impact courses designed to help students of all ages master the English language and achieve their academic goals.
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-20">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`group relative bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-800/80 rounded-[2rem] overflow-hidden shadow-xl shadow-slate-200/20 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex flex-col ${course.shadow} ${
                course.isWide ? "lg:col-span-3 md:col-span-2" : ""
              }`}
            >
              {/* Subtle Top Gradient Bar on Hover */}
              <div
                className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${course.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              ></div>

              <div className={`p-8 sm:p-10 flex flex-col flex-grow ${course.isWide ? "lg:flex-row lg:items-center gap-10" : ""}`}>
                
                {/* Content Block */}
                <div className={`flex-grow ${course.isWide ? "lg:w-2/3" : ""}`}>
                  <div className="flex justify-between items-start mb-6">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 ${course.isWide ? "bg-gradient-to-r from-amber-100 to-amber-50 dark:from-amber-900/30 dark:to-amber-800/20 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50" : ""}`}
                    >
                      {course.isWide && <Sparkles size={14} />}
                      {course.level}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                    {course.title}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed mb-8 font-light">
                    {course.description}
                  </p>

                  <div className="flex flex-wrap gap-5 text-sm font-medium text-slate-500 dark:text-slate-400 mb-8">
                    <div className="flex items-center gap-2">
                      <Clock3 size={18} className={course.iconColor} />
                      <span>Duration: { course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {/* <span>{course.students}</span> */}
                    </div>
                  </div>

                  {/* Features List */}
                  <div className={`space-y-3 mb-8 ${course.isWide ? "grid sm:grid-cols-2 sm:space-y-0 sm:gap-4" : ""}`}>
                    {course.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          size={18}
                          className={course.iconColor}
                        />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className={`${course.isWide ? "lg:w-1/3 lg:mb-0 mb-2" : "mt-auto"}`}>
                  <button className="w-full group/btn relative flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 rounded-xl font-semibold overflow-hidden transition-all hover:scale-[1.02] hover:shadow-lg active:scale-95">
                    <span className="relative z-10 flex items-center gap-2">
                      Explore Course
                      <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
                    </span>
                    {/* Hover Effect Background */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${course.gradient} opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300`}></div>
                    {/* Dark mode text fix on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 text-white flex items-center justify-center gap-2 font-semibold transition-opacity duration-300">
                      Explore Course
                      <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
                    </div>
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}