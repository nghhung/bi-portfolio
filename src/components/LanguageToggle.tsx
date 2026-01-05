import { Languages } from 'lucide-react';
import { useLanguage } from '../hooks';
import type { Language } from '../hooks';

interface LanguageToggleProps {
  language?: Language;
  onToggle?: () => void;
}

export function LanguageToggle({ language: propLanguage, onToggle }: LanguageToggleProps) {
  const { language: hookLanguage, toggleLanguage } = useLanguage();
  
  const currentLanguage = propLanguage ?? hookLanguage;
  const handleToggle = onToggle ?? toggleLanguage;

  return (
    <button
      onClick={handleToggle}
      className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 text-sm font-medium text-gray-700 dark:text-gray-300 min-w-[70px] justify-center"
      aria-label={`Switch to ${currentLanguage === 'en' ? 'Vietnamese' : 'English'}`}
      title={`Switch to ${currentLanguage === 'en' ? 'Tiếng Việt' : 'English'}`}
    >
      <Languages className="w-4 h-4" />
      <span className="uppercase">{currentLanguage}</span>
    </button>
  );
}
