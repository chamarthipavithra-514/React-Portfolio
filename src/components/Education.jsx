import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Technology (B.TECH)',
      major: 'Computer Science and Engineering',
      institution: 'SVPCET, Puttur',
      period: '2021 - 2025',
      grade: 'CGPA – 7.9/10',
      description: 'Focusing on core CS principles, problem-solving, and web technologies.'
    },
    {
      degree: 'Intermediate (MPC)',
      major: 'Mathematics, Physics, Chemistry',
      institution: 'Sri Chaitanya Junior College',
      period: '2019 - 2021',
      grade: 'Percentage – 65.3%',
      description: 'Strengthened analytical thinking and mathematical foundation.'
    },
    {
      degree: 'SSC',
      major: 'General Studies',
      institution: 'Sri Sai Ram Vidhyalaya (E.M) High School',
      period: '2018 - 2019',
      grade: 'CGPA – 9.2/10',
      description: 'Foundational academic studies with consistent excellence.'
    }
  ];

  return (
    <section id="education" className="py-24 px-6 sm:px-10 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            <span className="text-blue-600">Education</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            My academic background and qualifications.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto before:absolute before:left-0 md:before:left-1/2 before:top-0 before:h-full before:w-1 before:bg-blue-200 dark:before:bg-blue-900/30 before:-ml-0.5 pointer-events-none">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative mb-12 flex flex-col md:flex-row items-center justify-center gap-12 pointer-events-auto ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
            >
              <div className="hidden md:flex absolute left-1/2 -ml-6 w-12 h-12 rounded-full bg-blue-600 text-white items-center justify-center border-4 border-white dark:border-slate-950 z-10 shadow-lg">
                <GraduationCap size={20} />
              </div>

              <div className={`w-full md:w-1/2 flex flex-col ${index % 2 === 0 ? 'md:items-end md:text-right' : 'md:items-start md:text-left'}`}>
                <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 transition-all group">
                  <div className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold mb-2">
                    <Calendar size={16} /> {item.period}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 transition-colors">
                    {item.degree}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold mb-3">{item.major}</p>
                  <p className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-4 font-medium">
                    <MapPin size={16} /> {item.institution}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-bold border border-blue-100 dark:border-blue-800/50">
                    {item.grade}
                  </span>
                </div>
              </div>
              <div className="hidden md:block w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
