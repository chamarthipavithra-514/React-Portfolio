import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer id="contact" className="py-20 px-6 sm:px-10 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Contact <span className="text-blue-600">Information</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Feel free to reach out to me for job opportunities or any professional inquiries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl justify-center">
          {[
            { icon: <Mail size={24} />, title: 'Email', value: 'pavithrachamarthi2003@gmail.com', href: 'mailto:pavithrachamarthi2003@gmail.com' },
            { icon: <Linkedin size={24} />, title: 'LinkedIn', value: 'Pavithra Chamarthi', href: 'https://www.linkedin.com/in/pavithra-chamarthi-33b76a293/' },
            { icon: <Github size={24} />, title: 'GitHub', value: 'chamarthipavithra-514', href: 'https://github.com/chamarthipavithra-514' }
          ].map((item) => (
            <motion.a
              key={item.title}
              whileHover={{ scale: 1.05, y: -5 }}
              href={item.href}
              target="_blank"
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {item.icon}
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 break-all">{item.value}</p>
            </motion.a>
          ))}
        </div>

        <div className="pt-20 border-t border-slate-200 dark:border-slate-800 w-full flex flex-col md:flex-row justify-center items-center gap-6 text-slate-500 dark:text-slate-400">
          <p>© 2025 Pavithra Chamarthi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
