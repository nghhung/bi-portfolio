import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver, useLanguage } from '../hooks';
import type { PersonalInfo } from '../types';
import { Award, Briefcase, Users, TrendingUp } from 'lucide-react';
import { getBilingualContent } from '../utils';

interface AboutProps {
  personalInfo: PersonalInfo;
}

export function About({ personalInfo }: AboutProps) {
  const ref = useRef<HTMLElement>(null);
  const { isIntersecting } = useIntersectionObserver(ref, { threshold: 0.2 });
  const { bio, stats } = personalInfo;
  const { t, language } = useLanguage();

  const displayBio = getBilingualContent(bio, language);

  const statsConfig = [
    {
      icon: TrendingUp,
      value: stats.yearsExperience,
      labelKey: 'about.stats.yearsExperience',
      suffix: '+',
    },
    {
      icon: Briefcase,
      value: stats.projectsCompleted,
      labelKey: 'about.stats.projectsCompleted',
      suffix: '+',
    },
    {
      icon: Users,
      value: stats.teamSizeManaged,
      labelKey: 'about.stats.teamSizeManaged',
      suffix: '',
    },
    {
      icon: Award,
      value: stats.certifications,
      labelKey: 'about.stats.certifications',
      suffix: '',
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 px-4 bg-white dark:bg-gray-900"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="about-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t('about.title')}
          </h2>
          <div className="w-20 h-1 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full" aria-hidden="true" />
        </motion.div>

        {/* Professional Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed text-center">
              {displayBio}
            </p>
          </div>
        </motion.div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="list" aria-label="Professional statistics">
          {statsConfig.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.labelKey}
                initial={{ opacity: 0, y: 20 }}
                animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 text-center border border-blue-100 dark:border-gray-600 shadow-lg hover:shadow-xl transition-shadow duration-300"
                role="listitem"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
                    <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  </div>
                </div>
                <div className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-sm md:text-base font-medium text-gray-600 dark:text-gray-300">
                  {t(stat.labelKey)}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
