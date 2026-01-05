import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIntersectionObserver, useLanguage } from '../hooks';
import { ProjectCard } from '../components';
import type { ProjectsData, Project } from '../types';
import { X } from 'lucide-react';
import { getBilingualContent } from '../utils';

interface ProjectsProps {
  projectsData: ProjectsData;
}

export function Projects({ projectsData }: ProjectsProps) {
  const ref = useRef<HTMLElement>(null);
  const { isIntersecting } = useIntersectionObserver(ref, { threshold: 0.1 });
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();

  const handleExpand = (projectId: string) => {
    const project = projectsData.projects.find((p) => p.id === projectId);
    if (project) {
      setExpandedProject(project);
    }
  };

  const handleClose = () => {
    setExpandedProject(null);
  };

  // Handle keyboard events for modal
  useEffect(() => {
    if (!expandedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    
    // Focus the modal when it opens
    if (modalRef.current) {
      modalRef.current.focus();
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [expandedProject]);

  return (
    <>
      <section
        id="projects"
        ref={ref}
        className="py-20 px-4 bg-gray-50 dark:bg-gray-800"
        aria-labelledby="projects-heading"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 id="projects-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              {t('projects.title')}
            </h2>
            <div className="w-20 h-1 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full" aria-hidden="true" />
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch" role="list" aria-label="Projects and achievements">
            {projectsData.projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                role="listitem"
                className="h-full"
              >
                <ProjectCard project={project} onExpand={handleExpand} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for Expanded Project Details */}
      <AnimatePresence>
        {expandedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              ref={modalRef}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              tabIndex={-1}
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-start z-10">
                <div className="flex-1">
                  <h3 id="project-modal-title" className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {getBilingualContent(expandedProject.name, language)}
                  </h3>
                  {expandedProject.image && (
                    <img
                      src={expandedProject.image}
                      alt={`${getBilingualContent(expandedProject.name, language)} project screenshot`}
                      className="w-full h-48 object-cover rounded-lg mt-4"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                </div>
                <button
                  onClick={handleClose}
                  className="ml-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  aria-label="Close project details modal"
                >
                  <X className="w-6 h-6 text-gray-600 dark:text-gray-300" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* Description */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Description
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {getBilingualContent(expandedProject.description, language)}
                  </p>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    {t('projects.technologies')}
                  </h4>
                  <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used in project">
                    {expandedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                        role="listitem"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Outcomes */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    {t('projects.outcomes')}
                  </h4>
                  <ul className="space-y-2" aria-label="Project outcomes">
                    {expandedProject.outcomes.map((outcome, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-blue-600 dark:text-blue-400 mt-1" aria-hidden="true">✓</span>
                        <span>{getBilingualContent(outcome, language)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Case Study Section */}
                {expandedProject.caseStudy && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                      📋 Case Study
                    </h4>
                    
                    {/* Challenge */}
                    <div className="mb-4">
                      <h5 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">
                        🎯 {t('projects.challenge', { defaultValue: 'Challenge' })}
                      </h5>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                        {getBilingualContent(expandedProject.caseStudy.challenge, language)}
                      </p>
                    </div>

                    {/* Solution */}
                    <div className="mb-4">
                      <h5 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">
                        💡 {t('projects.solution', { defaultValue: 'Solution' })}
                      </h5>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                        {getBilingualContent(expandedProject.caseStudy.solution, language)}
                      </p>
                    </div>

                    {/* Results */}
                    <div>
                      <h5 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">
                        📈 {t('projects.results', { defaultValue: 'Results' })}
                      </h5>
                      <ul className="space-y-2 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                        {expandedProject.caseStudy.results.map((result, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                          >
                            <span className="text-blue-600 dark:text-blue-400 mt-1" aria-hidden="true">✓</span>
                            <span>{getBilingualContent(result, language)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Case Study Link (external) */}
                {expandedProject.caseStudyUrl && (
                  <div className="pt-4">
                    <a
                      href={expandedProject.caseStudyUrl}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
                      aria-label={`Read full case study for ${getBilingualContent(expandedProject.name, language)}`}
                    >
                      {t('common.buttons.viewCaseStudy')}
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
