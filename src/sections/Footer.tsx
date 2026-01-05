import { motion } from 'framer-motion';
import type { PersonalInfo, SectionLink } from '../types';
import { ArrowUp, Linkedin, Github, Mail, Twitter } from 'lucide-react';
import { useLanguage } from '../hooks';

interface FooterProps {
  personalInfo: PersonalInfo;
  sections: SectionLink[];
}

export function Footer({ personalInfo, sections }: FooterProps) {
  const { name, socialLinks } = personalInfo;
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinksConfig = [
    {
      name: 'LinkedIn',
      url: socialLinks.linkedin,
      icon: Linkedin,
    },
    {
      name: 'GitHub',
      url: socialLinks.github,
      icon: Github,
    },
    {
      name: 'Email',
      url: `mailto:${socialLinks.email}`,
      icon: Mail,
    },
    ...(socialLinks.twitter
      ? [
          {
            name: 'Twitter',
            url: socialLinks.twitter,
            icon: Twitter,
          },
        ]
      : []),
  ];

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 py-12 px-4 relative" role="contentinfo">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Column */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">{name}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              QA Manager passionate about building quality through automation and leadership.
              Let's connect and create something amazing together.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">{t('footer.quickLinks')}</h3>
            <nav className="space-y-2" aria-label="Footer navigation">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={section.href}
                  className="block text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  {t(`common.navigation.${section.id}`) || section.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Links Column */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">{t('footer.connect')}</h3>
            <div className="flex gap-4" role="list" aria-label="Social media links">
              {socialLinksConfig.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-800 hover:bg-blue-600 rounded-lg transition-colors"
                    aria-label={`Visit ${social.name} profile`}
                    role="listitem"
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} {name}. {t('footer.copyright')}
            </p>

            {/* Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors text-sm"
              aria-label="Scroll back to top of page"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
              {t('common.buttons.backToTop')}
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
