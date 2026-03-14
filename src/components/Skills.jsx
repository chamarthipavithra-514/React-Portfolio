import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Database, Terminal, GitBranch, MessageSquare } from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'JavaScript (ES6+)', icon: <Terminal className="text-yellow-500" />, category: 'Languages' },
    { name: 'SQL (Basic)', icon: <Database className="text-blue-500" />, category: 'Languages' },
    { name: 'React 19', icon: <Code2 className="text-cyan-500" />, category: 'Frontend' },
    { name: 'HTML5', icon: <Layout className="text-orange-500" />, category: 'Frontend' },
    { name: 'CSS3', icon: <Layout className="text-blue-500" />, category: 'Frontend' },
    { name: 'Tailwind CSS', icon: <Layout className="text-sky-500" />, category: 'Frontend' },
    { name: 'Bootstrap', icon: <Layout className="text-purple-500" />, category: 'Frontend' },
    { name: 'Git', icon: <GitBranch className="text-red-500" />, category: 'Tools' },
    { name: 'GitHub', icon: <GitBranch className="text-slate-500" />, category: 'Tools' },
    { name: 'VS Code', icon: <Terminal className="text-blue-600" />, category: 'Tools' },
    { name: 'OOPS', icon: <Code2 className="text-green-500" />, category: 'Core Skills' },
    { name: 'Debugging', icon: <Terminal className="text-red-400" />, category: 'Core Skills' },
    { name: 'Problem Solving', icon: <Terminal className="text-orange-400" />, category: 'Core Skills' },
    { name: 'Communication', icon: <MessageSquare className="text-emerald-500" />, category: 'Core Skills' },
  ];

  return (
    <section id="skills" className="py-24 px-6 sm:px-10 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Technical <span className="text-blue-600">Skills</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive overview of my programming languages, frameworks, and tools.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ delay: index * 0.05 }}
              className="group p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center gap-3 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
            >
              <div className="p-3 rounded-xl bg-white dark:bg-slate-800 shadow-md transition-all">
                {skill.icon}
              </div>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
