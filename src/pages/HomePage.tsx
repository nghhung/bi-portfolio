import { Navigation } from '../components';
import { Hero, About, Skills, Experience, Projects, Blog, Contact, Footer } from '../sections';
import { personalInfo } from '../data/personal';
import { skillsData } from '../data/skills';
import { experienceData } from '../data/experience';
import { projectsData } from '../data/projects';
import { articlesData } from '../data/articles';
import type { SectionLink } from '../types';

const sections: SectionLink[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'blog', label: 'Blog', href: '#blog' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function HomePage() {
  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Skip to main content link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navigation sections={sections} activeSection="hero" />
      
      <main id="main-content">
        <Hero personalInfo={personalInfo} onContactClick={handleContactClick} />
        <About personalInfo={personalInfo} />
        <Skills skillsData={skillsData} />
        <Experience experienceData={experienceData} />
        <Projects projectsData={projectsData} />
        <Blog articlesData={articlesData} />
        <Contact personalInfo={personalInfo} />
      </main>

      <Footer personalInfo={personalInfo} sections={sections} />
    </>
  );
}
