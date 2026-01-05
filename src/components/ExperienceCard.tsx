import { useRef } from 'react';
import type { Experience } from '../types';
import { useIntersectionObserver, useLanguage } from '../hooks';
import { getBilingualContent } from '../utils';

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

export function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isIntersecting } = useIntersectionObserver(cardRef, {
    threshold: 0.2,
    freezeOnceVisible: true,
  });
  const { language, t } = useLanguage();

  const title = getBilingualContent(experience.title, language);
  const duration = getBilingualContent(experience.duration, language);

  return (
    <div
      ref={cardRef}
      className={`relative transition-all duration-700 ${
        isIntersecting
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline connector */}
      <div className="flex items-start gap-6">
        {/* Timeline dot and line */}
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 ring-4 ring-blue-100 dark:ring-blue-900 flex-shrink-0" />
          {index !== 0 && (
            <div className="w-0.5 h-full bg-gradient-to-b from-blue-500 to-purple-600 -mt-4" />
          )}
        </div>

        {/* Card content */}
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300 mb-8">
          {/* Header */}
          <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {title}
            </h3>
            <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold mb-1">
              {experience.company}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {duration}
            </p>
          </div>

          {/* Technologies */}
          {experience.technologies.length > 0 && (
            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Responsibilities */}
          {experience.responsibilities.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {t('experience.responsibilities')}:
              </h4>
              <ul className="list-disc list-inside space-y-1">
                {experience.responsibilities.map((responsibility, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-gray-600 dark:text-gray-400"
                  >
                    {getBilingualContent(responsibility, language)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Achievements */}
          {experience.achievements.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {t('experience.achievements')}:
              </h4>
              <ul className="list-disc list-inside space-y-1">
                {experience.achievements.map((achievement, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-gray-600 dark:text-gray-400 font-medium"
                  >
                    {getBilingualContent(achievement, language)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
