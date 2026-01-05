import { useParams, Link, Navigate } from 'react-router-dom';
import { articlesData } from '../data/articles';
import { Calendar, Clock, Tag } from 'lucide-react';
import { useLanguage } from '../hooks';
import { getBilingualContent } from '../utils';

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  
  const article = articlesData.articles.find(a => a.slug === slug);

  // Redirect to blog page if article not found
  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === 'vi' ? 'vi-VN' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const categoryTranslationKeys: Record<string, string> = {
    'automation-testing': 'blog.categories.automationTesting',
    'manual-testing': 'blog.categories.manualTesting',
    'qa-best-practices': 'blog.categories.qaBestPractices',
    'team-management': 'blog.categories.teamManagement',
    'career-tips': 'blog.categories.careerTips',
  };

  const articleTitle = getBilingualContent(article.title, language);
  const articleContent = getBilingualContent(article.content, language);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <article className="container mx-auto px-4 py-24 max-w-4xl">
        {/* Back Navigation */}
        <Link 
          to="/blog" 
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-8"
        >
          ← {t('blog.backToBlog')}
        </Link>

        {/* Article Header */}
        <header className="mb-8">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
              {t(categoryTranslationKeys[article.category])}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {articleTitle}
          </h1>

          <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-400 mb-6">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{formatDate(article.publishDate)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span>{article.readingTime} {t('blog.minRead')}</span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-8 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800">
            <img 
              src={article.featuredImage} 
              alt={articleTitle}
              className="w-full h-64 md:h-96 object-cover"
              onError={(e) => {
                e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="400"%3E%3Crect fill="%23ddd" width="800" height="400"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24"%3EArticle Image%3C/text%3E%3C/svg%3E';
              }}
            />
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
          <div className="whitespace-pre-wrap">{articleContent}</div>
        </div>

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
            <div className="flex items-center gap-2 flex-wrap">
              <Tag size={20} className="text-gray-600 dark:text-gray-400" />
              {article.tags.map(tag => (
                <span 
                  key={tag}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Back to Blog CTA */}
        <div className="mt-12 text-center">
          <Link 
            to="/blog"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {t('blog.viewAll')}
          </Link>
        </div>
      </article>
    </div>
  );
}
