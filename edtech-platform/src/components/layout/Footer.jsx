import { Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0a0a0a] border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300 antialiased">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-10">
          
          {/* Left: Brand & Description */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-sm">
            <Link to="/" className="inline-block">
              <h2 className="text-2xl font-black tracking-tighter flex items-center gap-1">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  English
                </span>
                <span className="text-slate-900 dark:text-white">Classes</span>
              </h2>
            </Link>
            <p className="mt-4 text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
              Empowering students globally to become fluent, confident English speakers through immersive mentorship.
            </p>
            
            {/* Socials (Using Raw SVGs since Lucide removed brand icons) */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://github.com/iamvaishnavi-sharma"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all hover:-translate-y-0.5"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.4 5.4 0 0 0-1.5-3.8 5.3 5.3 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.5 5 1.9 5 1.9a5.3 5.3 0 0 0-.1 3.8A5.4 5.4 0 0 0 3 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"/>
                  <path d="M9 18c-4.5 1.6-5-2.5-5-2.5"/>
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-all hover:-translate-y-0.5"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all hover:-translate-y-0.5"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Links & Contact Grid */}
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16 text-center sm:text-left">
            
            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Explore</h3>
              <ul className="space-y-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                {["Home", "Courses", "Tutors", "Pricing"].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Programs */}
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Programs</h3>
              <ul className="space-y-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                <li><a href="#courses" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Academic (Grades 1-10)</a></li>
                <li><a href="#courses" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">SAT & PSAT Prep</a></li>
                <li><a href="#courses" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Spoken English</a></li>
                <li><a href="#courses" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Personalised 1-on-1</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Contact</h3>
              <ul className="space-y-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                <li>
                  <a href="tel:+919634963612" className="flex items-center justify-center sm:justify-start gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <Phone size={16} className="text-blue-600 dark:text-blue-400" />
                    +91 7975073574
                  </a>
                </li>
                <li>
                  <a href="mailto:svaishnavi.23.1998@gmail.com" className="flex items-center justify-center sm:justify-start gap-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <Mail size={16} className="text-indigo-600 dark:text-indigo-400" />
                    enquiry.englishclasses@gmail.com
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 dark:border-slate-800/80 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            © {new Date().getFullYear()} English Classes. 
            <span className="ml-2 pl-2 border-l border-slate-300 dark:border-slate-700 hidden sm:inline">
              Built with <a href="https://elv8.works" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-bold">Love</a>
            </span>
          </p>
          <div className="flex gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
}