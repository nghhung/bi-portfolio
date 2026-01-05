import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useIntersectionObserver, useLanguage } from '../hooks';
import { ArticleCard } from '../components';
import type { ArticlesData, ArticleCategory } from '../types';
import { ArrowRight } from 'lucide-react';

interface BlogProps {
  articlesData: ArticlesData;
}

export function Blog({ articlesData }: BlogProps) {
  const ref = useRef<HTMLElement>(null);
  const { isIntersecting } = useIntersectionObserver(ref, { threshold: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'all'>('all');
  const { t } = useLanguage();

  const categoryLabels: Record<ArticleCategory | 'all', string> = {
    'all': t('blog.categories.all'),
    'automation-testing': t('blog.categories.automationTesting'),
    'manual-testing': t('blog.categories.manualTesting'),
    'qa-best-practices': t('blog.categories.qaBestPractices'),
    'team-management': t('blog.categories.teamManagement'),
    'career-tips': t('blog.categories.careerTips'),
  };

  // Sort articles by publish date (most recent first)
  const sortedArticles = [...articlesData.articles].sort(
    (a, b) => b.publishDate.getTime() - a.publishDate.getTime()
  );

  // Filter by category
  const filteredArticles =
    selectedCategory === 'all'
      ? sortedArticles
      : sortedArticles.filter((article) => article.category === selectedCategory);

  // Show max 6 featured articles
  const displayedArticles = filteredArticles.slice(0, 6);

  const categories: Array<ArticleCategory | 'all'> = [
    'all',
    'automation-testing',
    'manual-testing',
    'qa-best-practices',
    'team-management',
    'career-tips',
  ];

  return (
    <section
      id="blog"
      ref={ref}
      className="py-20 px-4 bg-white dark:bg-gray-900"
      aria-labelledby="blog-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 id="blog-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t('blog.title')}
          </h2>
          <div className="w-20 h-1 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full mb-6" aria-hidden="true" />
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('blog.subtitle')}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Filter articles by category">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-blue-600 dark:bg-blue-500 text-white shadow-lg'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
                aria-pressed={selectedCategory === category}
                aria-label={`Filter by ${categoryLabels[category]}`}
              >
                {categoryLabels[category]}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 items-stretch" role="list" aria-label="Blog articles">
          {displayedArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              role="listitem"
              className="h-full"
            >
              <ArticleCard article={article} />
            </motion.div>
          ))}
        </div>

        {/* No Articles Message */}
        {displayedArticles.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isIntersecting ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center py-12"
            role="status"
          >
            <p className="text-lg text-gray-600 dark:text-gray-400">
              {t('blog.noArticles')}
            </p>
          </motion.div>
        )}

        {/* View All Link - Always show if there are more than 6 articles */}
        {articlesData.articles.length > 6 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center"
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              aria-label="View all blog articles"
            >
              {t('blog.viewAll')}
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
