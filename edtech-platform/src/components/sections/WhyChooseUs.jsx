import { motion } from "framer-motion";
import {
  Mic2,
  Users,
  Clock3,
  Briefcase,
  MessageSquare,
  Award,
} from "lucide-react";

const features = [
  {
    icon: Mic2,
    title: "Speak Fluently",
    description:
      "Build confidence through daily speaking practice and real-life conversational drills.",
    iconColor: "text-blue-600 dark:text-blue-400",
    iconBg: "bg-blue-50 dark:bg-blue-500/10",
    gradient: "from-blue-600 to-cyan-500",
    hoverBorder: "group-hover:border-blue-500/30",
  },
  {
    icon: Users,
    title: "Live Mentorship",
    description:
      "Learn directly from certified trainers in engaging, small-batch live sessions.",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-50 dark:bg-emerald-500/10",
    gradient: "from-emerald-600 to-teal-400",
    hoverBorder: "group-hover:border-emerald-500/30",
  },
  {
    icon: Clock3,
    title: "Flexible Timings",
    description:
      "Choose convenient batches that fit your busy schedule with weekday and weekend options.",
    iconColor: "text-amber-500 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-500/10",
    gradient: "from-amber-500 to-orange-400",
    hoverBorder: "group-hover:border-amber-500/30",
  },
  {
    icon: Briefcase,
    title: "Interview Prep",
    description:
      "Master HR interviews, group discussions, and professional workplace communication.",
    iconColor: "text-purple-600 dark:text-purple-400",
    iconBg: "bg-purple-50 dark:bg-purple-500/10",
    gradient: "from-purple-600 to-fuchsia-500",
    hoverBorder: "group-hover:border-purple-500/30",
  },
  {
    icon: MessageSquare,
    title: "Practical Usage",
    description:
      "Rapidly improve your pronunciation, vocabulary, and everyday English phrasing.",
    iconColor: "text-rose-500 dark:text-rose-400",
    iconBg: "bg-rose-50 dark:bg-rose-500/10",
    gradient: "from-rose-500 to-pink-400",
    hoverBorder: "group-hover:border-rose-500/30",
  },
  {
    icon: Award,
    title: "Verified Certificate",
    description:
      "Receive a recognized certificate of achievement after successfully completing your course.",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    iconBg: "bg-indigo-50 dark:bg-indigo-500/10",
    gradient: "from-indigo-600 to-blue-500",
    hoverBorder: "group-hover:border-indigo-500/30",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 lg:py-32 bg-slate-50 dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden antialiased">
      {/* Decorative Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-[10%] w-[40%] h-[40%] rounded-full bg-blue-200/20 dark:bg-blue-900/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[40%] rounded-full bg-indigo-200/20 dark:bg-indigo-900/10 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <span className="h-px w-8 bg-blue-600/50"></span>
            <span className="text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-widest text-xs">
              The Advantage
            </span>
            <span className="h-px w-8 bg-blue-600/50"></span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            More Than Just <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              English Classes
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light">
            We focus on helping you become a confident, fluent speaker through practical learning, expert guidance, and consistent real-world practice.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -5 }}
                className={`group relative bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-800/80 rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/20 dark:shadow-none hover:shadow-2xl transition-all duration-300 overflow-hidden ${feature.hoverBorder}`}
              >
                {/* Top Border Gradient Reveal on Hover */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${feature.iconBg}`}
                >
                  <Icon size={28} className={feature.iconColor} strokeWidth={2.2} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400 font-light">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}