import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver, useLanguage } from '../hooks';
import { SkillCard } from '../components';
import type { SkillsData } from '../types';

interface SkillsProps {
  skillsData: SkillsData;
}

export function Skills({ skillsData }: SkillsProps) {
  const ref = useRef<HTMLElement>(null);
  const { isIntersecting } = useIntersectionObserver(ref, { threshold: 0.1 });
  const { t } = useLanguage();

  const categoryLabels = {
    automation: t('skills.categories.automation'),
    manual: t('skills.categories.manual'),
    management: t('skills.categories.management'),
    training: t('skills.categories.training'),
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="py-20 px-4 bg-gray-50 dark:bg-gray-800"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="skills-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t('skills.title')}
          </h2>
          <div className="w-20 h-1 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full" aria-hidden="true" />
        </motion.div>

        {/* Skills Grid - Four Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {(Object.keys(skillsData.categories) as Array<keyof typeof skillsData.categories>).map(
            (category, categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className="space-y-4"
              >
                {/* Category Header */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                  {categoryLabels[category]}
                </h3>

                {/* Skills in Category */}
                <div className="space-y-4" role="list" aria-label={`${categoryLabels[category]} skills`}>
                  {skillsData.categories[category].map((skill, skillIndex) => (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: categoryIndex * 0.1 + skillIndex * 0.05,
                      }}
                      role="listitem"
                      className="h-full"
                    >
                      <SkillCard skill={skill} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
