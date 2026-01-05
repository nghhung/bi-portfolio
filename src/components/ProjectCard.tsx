import type { Project } from '../types';
import { useLanguage } from '../hooks';
import { getBilingualContent } from '../utils';

interface ProjectCardProps {
  project: Project;
  onExpand: (id: string) => void;
}

export function ProjectCard({ project, onExpand }: ProjectCardProps) {
  const { language, t } = useLanguage();
  
  const projectName = getBilingualContent(project.name, language);
  const projectDescription = getBilingualContent(project.description, language);

  const handleLearnMore = () => {
    onExpand(project.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleLearnMore();
    }
  };

  // Show max 5 technologies, rest will be shown in modal
  const displayedTechnologies = project.technologies.slice(0, 5);
  const remainingCount = project.technologies.length - 5;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group h-full flex flex-col">
      {/* Project Image */}
      {project.image && (
        <div className="relative h-48 overflow-hidden flex-shrink-0">
          <img
            src={project.image}
            alt={projectName}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              // Fallback for missing images
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      )}

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Project Name - fixed height */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 min-h-[28px]">
          {projectName}
        </h3>

        {/* Description - fixed height with line clamp */}
        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 min-h-[72px]">
          {projectDescription}
        </p>

        {/* Technologies - fixed height */}
        {project.technologies.length > 0 && (
          <div className="mb-4 min-h-[76px]">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {t('projects.technologies')}:
            </h4>
            <div className="flex flex-wrap gap-2">
              {displayedTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full"
                >
                  {tech}
                </span>
              ))}
              {remainingCount > 0 && (
                <span className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                  +{remainingCount} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons - always at bottom */}
        <div className="flex gap-3 mt-auto pt-4">
          <button
            onClick={handleLearnMore}
            onKeyDown={handleKeyDown}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
            aria-label={`Learn more about ${projectName}`}
          >
            {t('common.buttons.learnMore')}
          </button>
          
          {project.caseStudyUrl && (
            <a
              href={project.caseStudyUrl}
              className="px-4 py-2 border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-sm font-medium rounded-lg transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View case study for ${projectName}`}
            >
              {t('projects.caseStudy')}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
