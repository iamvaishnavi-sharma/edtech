import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    location: "Bengaluru",
    course: "Spoken English",
    image: "https://i.pravatar.cc/150?img=12",
    review:
      "Within just three months I became confident enough to speak fluently during interviews. The sessions were engaging and practical.",
  },
  {
    name: "Emily Johnson",
    location: "USA",
    course: "SAT Preparation",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "The SAT verbal strategies were excellent. My reading score improved significantly, and I felt much more confident on test day.",
  },
  {
    name: "Aarav Patel",
    location: "Ahmedabad",
    course: "Grade 8 English",
    image: "https://i.pravatar.cc/150?img=15",
    review:
      "Grammar became much easier after joining these classes. My school grades improved and I now enjoy English.",
  },
  {
    name: "Sophia Williams",
    location: "UAE",
    course: "Academic Writing",
    image: "https://i.pravatar.cc/150?img=45",
    review:
      "The writing sessions helped me organize my ideas better. I received excellent feedback and improved my essays.",
  },
  {
    name: "Neha Gupta",
    location: "Delhi",
    course: "Spoken English",
    image: "https://i.pravatar.cc/150?img=20",
    review:
      "Every class was interactive. I lost my fear of speaking English in front of others.",
  },
  {
    name: "David Miller",
    location: "UK",
    course: "PSAT Prep",
    image: "https://i.pravatar.cc/150?img=60",
    review:
      "Very structured lessons with personalized guidance. Highly recommended for PSAT preparation.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 lg:py-32 bg-slate-50 dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden antialiased"
    >
      {/* Decorative Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[30%] h-[40%] rounded-full bg-blue-200/20 dark:bg-blue-900/10 blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[40%] rounded-full bg-indigo-200/20 dark:bg-indigo-900/10 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <span className="h-px w-8 bg-blue-600/50"></span>
            <span className="text-blue-600 dark:text-blue-400 uppercase tracking-widest text-xs font-bold">
              Testimonials
            </span>
            <span className="h-px w-8 bg-blue-600/50"></span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Loved By <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Students</span>
          </h2>

          <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light">
            Meet the learners who improved their English through our structured, practical, and personalized teaching approach.
          </p>
        </motion.div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-20">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="group relative bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-800/80 rounded-[2rem] p-8 lg:p-10 shadow-xl shadow-slate-200/20 dark:shadow-none hover:shadow-2xl hover:border-blue-500/30 dark:hover:border-blue-500/30 transition-all duration-300 flex flex-col hover:-translate-y-1 overflow-hidden"
            >
              {/* Top Highlight on Hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Icon */}
              <Quote
                size={32}
                strokeWidth={1.5}
                className="text-blue-500/40 dark:text-blue-400/30 mb-6 transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-blue-500"
              />

              {/* Review Text */}
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-light flex-grow text-[15px]">
                "{item.review}"
              </p>

              {/* Stars */}
              <div className="flex mt-8 mb-6 gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill="currentColor"
                    className="text-amber-400 dark:text-amber-500"
                  />
                ))}
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-slate-200 dark:bg-slate-800/80 mb-6"></div>

              {/* User Profile */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800"
                />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white tracking-tight text-sm">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.location}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                    <span className="text-blue-600 dark:text-blue-400 text-xs font-semibold tracking-wide">
                      {item.course}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}