import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArticleCard } from '../components';
import { articlesData } from '../data/articles';
import type { ArticleCategory } from '../types';

const categories: { value: ArticleCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Articles' },
  { value: 'automation-testing', label: 'Automation Testing' },
  { value: 'manual-testing', label: 'Manual Testing' },
  { value: 'qa-best-practices', label: 'QA Best Practices' },
  { value: 'team-management', label: 'Team Management' },
  { value: 'career-tips', label: 'Career Tips' },
];

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'all'>('all');

  const filteredArticles = selectedCategory === 'all'
    ? articlesData.articles
    : articlesData.articles.filter(article => article.category === selectedCategory);

  // Sort by publish date descending (most recent first)
  const sortedArticles = [...filteredArticles].sort(
    (a, b) => b.publishDate.getTime() - a.publishDate.getTime()
  );

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 py-24">
        {/* Header */}
        <div className="mb-12">
          <Link 
            to="/" 
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog & Articles</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Insights on QA, testing, automation, and team management
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map(category => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === category.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Articles Count */}
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {sortedArticles.length} {sortedArticles.length === 1 ? 'article' : 'articles'} found
        </p>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {/* Empty State */}
        {sortedArticles.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No articles found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
