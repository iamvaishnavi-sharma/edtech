import { motion } from "framer-motion";
import { Users, Star, Video, GraduationCap } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "5,000+",
    label: "Students Trained",
    iconColor: "text-blue-600 dark:text-blue-400",
    iconBg: "bg-blue-50 dark:bg-blue-500/10",
    gradient: "from-blue-600 to-cyan-500",
    borderColor: "group-hover:border-blue-500/30",
    shadowColor: "group-hover:shadow-blue-500/10",
  },
  {
    icon: Star,
    value: "4.9★",
    label: "Student Rating",
    iconColor: "text-amber-500 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-500/10",
    gradient: "from-amber-500 to-orange-400",
    borderColor: "group-hover:border-amber-500/30",
    shadowColor: "group-hover:shadow-amber-500/10",
  },
  {
    icon: Video,
    value: "100%",
    label: "Live Classes",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-50 dark:bg-emerald-500/10",
    gradient: "from-emerald-600 to-teal-400",
    borderColor: "group-hover:border-emerald-500/30",
    shadowColor: "group-hover:shadow-emerald-500/10",
  },
  {
    icon: GraduationCap,
    value: "25+",
    label: "Expert Trainers",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    iconBg: "bg-indigo-50 dark:bg-indigo-500/10",
    gradient: "from-indigo-600 to-purple-500",
    borderColor: "group-hover:border-indigo-500/30",
    shadowColor: "group-hover:shadow-indigo-500/10",
  },
];

export default function Stats() {
  return (
    <section className="relative py-24 bg-white dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden antialiased">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[30%] h-[40%] rounded-full bg-blue-100/50 dark:bg-blue-900/10 blur-[100px]"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[25%] h-[30%] rounded-full bg-indigo-100/50 dark:bg-indigo-900/10 blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <span className="h-px w-8 bg-blue-600/50"></span>
            <span className="text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-widest text-xs">
              Trusted Across India
            </span>
            <span className="h-px w-8 bg-blue-600/50"></span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Thousands of Students <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-slate-400 dark:from-slate-300 dark:to-slate-500">
              Have Started Their Journey
            </span>
          </h2>

          <p className="mt-6 text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-light">
            We help learners transform their spoken English, communication skills, and confidence through immersive, structured live learning.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-20">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -8 }}
                className={`group relative rounded-[2rem] bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-800/80 p-8 text-center transition-all duration-300 shadow-xl shadow-slate-200/20 dark:shadow-none hover:shadow-2xl ${item.borderColor} ${item.shadowColor} overflow-hidden`}
              >
                {/* Subtle top highlight on hover */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                <div
                  className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${item.iconBg}`}
                >
                  <Icon size={28} className={item.iconColor} strokeWidth={2.5} />
                </div>

                <h3 className={`mt-8 text-4xl lg:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br ${item.gradient}`}>
                  {item.value}
                </h3>

                <p className="mt-3 text-slate-600 dark:text-slate-400 font-medium tracking-wide">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}