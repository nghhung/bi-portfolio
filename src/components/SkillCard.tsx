import type { Skill } from '../types';
import { useLanguage } from '../hooks';
import { getBilingualContent } from '../utils';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const { language, t } = useLanguage();
  const skillName = getBilingualContent(skill.name, language);

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full min-h-[180px] flex flex-col">
      {/* Icon */}
      <div className="text-4xl mb-4 transition-transform duration-300 group-hover:scale-110 flex-shrink-0">
        {skill.icon}
      </div>

      {/* Skill Name */}
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 min-h-[56px] flex items-center">
        {skillName}
      </h3>

      {/* Proficiency Bar */}
      <div className="space-y-2 mt-auto">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600 dark:text-gray-400">{t('skills.proficiency')}</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {skill.proficiency}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-500 group-hover:from-blue-600 group-hover:to-purple-700"
            style={{ width: `${skill.proficiency}%` }}
            role="progressbar"
            aria-valuenow={skill.proficiency}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${skillName} proficiency: ${skill.proficiency}%`}
          />
        </div>
      </div>
    </div>
  );
}
