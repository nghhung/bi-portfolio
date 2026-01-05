import { Link } from 'react-router-dom';
import { LazyImage } from './LazyImage';
import type { Article } from '../types';
import { useLanguage } from '../hooks';
import { getBilingualContent } from '../utils';

interface ArticleCardProps {
  article: Article;
}

// Category colors
const categoryColors: Record<string, string> = {
  'automation-testing': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'manual-testing': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'qa-best-practices': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'team-management': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  'career-tips': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
};

// Category translation keys
const categoryTranslationKeys: Record<string, string> = {
  'automation-testing': 'blog.categories.automationTesting',
  'manual-testing': 'blog.categories.manualTesting',
  'qa-best-practices': 'blog.categories.qaBestPractices',
  'team-management': 'blog.categories.teamManagement',
  'career-tips': 'blog.categories.careerTips',
};

export function ArticleCard({ article }: ArticleCardProps) {
  const { language, t } = useLanguage();
  
  const articleTitle = getBilingualContent(article.title, language);
  const articleExcerpt = getBilingualContent(article.excerpt, language);
  
  // Handle invalid dates gracefully
  const isValidDate = !isNaN(article.publishDate.getTime());
  
  const formattedDate = isValidDate
    ? article.publishDate.toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Invalid Date';

  const categoryLabel = t(categoryTranslationKeys[article.category] || article.category);

  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group h-full flex flex-col">
      {/* Featured Image */}
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <LazyImage
          src={article.featuredImage}
          alt={articleTitle}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          onError={(e) => {
            // Fallback for missing images
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span
            className={`px-3 py-1 text-xs font-semibold rounded-full ${
              categoryColors[article.category] || 'bg-gray-100 text-gray-800'
            }`}
          >
            {categoryLabel}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors min-h-[56px]">
          {articleTitle}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 flex-grow">
          {articleExcerpt}
        </p>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mt-auto">
          <time dateTime={article.publishDate.toISOString()}>
            {formattedDate}
          </time>
          <span className="flex items-center gap-1">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {article.readingTime} {t('blog.minRead')}
          </span>
        </div>

        {/* Read More Link */}
        <Link
          to={`/blog/${article.slug}`}
          className="inline-flex items-center gap-2 mt-4 text-blue-600 dark:text-blue-400 font-medium hover:gap-3 transition-all duration-200"
        >
          {t('blog.readMore')}
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </article>
  );
}
