import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver, useLanguage } from '../hooks';
import { ContactForm } from '../components';
import type { PersonalInfo, ContactFormData } from '../types';
import { Mail, Linkedin, Github, Twitter, ArrowUp } from 'lucide-react';

interface ContactProps {
  personalInfo: PersonalInfo;
}

export function Contact({ personalInfo }: ContactProps) {
  const ref = useRef<HTMLElement>(null);
  const { isIntersecting } = useIntersectionObserver(ref, { threshold: 0.2 });
  const { email, socialLinks } = personalInfo;
  const { t } = useLanguage();

  const handleSubmit = async (data: ContactFormData) => {
    // In a real application, this would send the form data to a backend
    console.log('Form submitted:', data);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // For now, just log success
    alert(t('contact.form.success'));
  };

  const socialLinksConfig = [
    {
      name: 'LinkedIn',
      url: socialLinks.linkedin,
      icon: Linkedin,
      color: 'hover:text-blue-600 dark:hover:text-blue-400',
    },
    {
      name: 'GitHub',
      url: socialLinks.github,
      icon: Github,
      color: 'hover:text-gray-900 dark:hover:text-gray-100',
    },
    {
      name: 'Email',
      url: `mailto:${socialLinks.email}`,
      icon: Mail,
      color: 'hover:text-red-600 dark:hover:text-red-400',
    },
    ...(socialLinks.twitter
      ? [
          {
            name: 'Twitter',
            url: socialLinks.twitter,
            icon: Twitter,
            color: 'hover:text-blue-400 dark:hover:text-blue-300',
          },
        ]
      : []),
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 px-4 bg-gray-50 dark:bg-gray-800"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="contact-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t('contact.title')}
          </h2>
          <div className="w-20 h-1 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full mb-6" aria-hidden="true" />
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-end">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <ContactForm onSubmit={handleSubmit} />
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6 flex flex-col"
          >
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                {t('contact.connect')}
              </h3>
              
              <nav className="space-y-4" aria-label="Social media links">
                {socialLinksConfig.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 transition-all duration-300 ${social.color} hover:shadow-md`}
                      aria-label={`Connect on ${social.name}`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                      <span className="font-medium">{social.name}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                {t('contact.emailDirectly')}
              </h3>
              <a
                href={`mailto:${email}`}
                className="text-blue-600 dark:text-blue-400 hover:underline break-all"
                aria-label={`Send email to ${email}`}
              >
                {email}
              </a>
            </div>

            {/* Back to Top Button - aligned with Send Message */}
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              aria-label="Back to top of page"
            >
              <ArrowUp className="w-5 h-5" aria-hidden="true" />
              {t('common.buttons.backToTop', { defaultValue: 'Back to Top' })}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
