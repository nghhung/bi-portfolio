import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { LazyImage } from '../components';
import { useLanguage } from '../hooks';
import type { PersonalInfo } from '../types';
import { getBilingualContent } from '../utils';

interface HeroProps {
  personalInfo: PersonalInfo;
  onContactClick: () => void;
}

export function Hero({ personalInfo, onContactClick }: HeroProps) {
  const { name, title, tagline, profileImage, resumeUrl } = personalInfo;
  const { t, language } = useLanguage();

  const displayTitle = getBilingualContent(title, language);
  const displayTagline = getBilingualContent(tagline, language);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800"
      aria-label="Hero section"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <LazyImage
            src={profileImage}
            alt={`${name} - Profile picture`}
            className="w-40 h-40 md:w-48 md:h-48 rounded-full mx-auto object-cover border-4 border-blue-500 dark:border-blue-400 shadow-xl"
            onError={(e) => {
              // Fallback to placeholder if image fails to load
              e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=200&background=6366f1&color=fff`;
            }}
          />
        </motion.div>

        {/* Name and Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-gray-900 dark:text-white">
            {name}
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 text-blue-600 dark:text-blue-400">
            {displayTitle}
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          {displayTagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={onContactClick}
            className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            aria-label="Contact me - Navigate to contact section"
          >
            {t('common.buttons.contactMe', { defaultValue: 'Contact Me' })}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </button>
          
          <a
            href={resumeUrl}
            download
            className="group px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-blue-600 dark:text-blue-400 border-2 border-blue-600 dark:border-blue-400 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            aria-label="Download resume"
          >
            <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" aria-hidden="true" />
            {t('common.buttons.viewResume', { defaultValue: 'View Resume' })}
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-16"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-2 text-gray-400 dark:text-gray-500">
            <span className="text-sm font-medium">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-gray-400 dark:border-gray-500 rounded-full flex justify-center pt-2"
            >
              <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
