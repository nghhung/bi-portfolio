import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver, useLanguage } from '../hooks';
import { ExperienceCard } from '../components';
import type { ExperienceData } from '../types';

interface ExperienceProps {
  experienceData: ExperienceData;
}

export function Experience({ experienceData }: ExperienceProps) {
  const ref = useRef<HTMLElement>(null);
  const { isIntersecting } = useIntersectionObserver(ref, { threshold: 0.1 });
  const { t } = useLanguage();

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 px-4 bg-white dark:bg-gray-900"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="experience-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t('experience.title')}
          </h2>
          <div className="w-20 h-1 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full" aria-hidden="true" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Experience Cards */}
          <div className="space-y-12" role="list" aria-label="Work experience timeline">
            {experienceData.experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                role="listitem"
              >
                <ExperienceCard experience={experience} index={index} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
