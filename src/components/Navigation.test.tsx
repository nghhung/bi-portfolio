import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Navigation } from './Navigation';
import { ThemeProvider } from '../hooks';
import type { SectionLink } from '../types';

// Mock sections data
const mockSections: SectionLink[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

// Helper to render Navigation with ThemeProvider
const renderNavigation = (activeSection: string = 'hero') => {
  return render(
    <ThemeProvider>
      <Navigation sections={mockSections} activeSection={activeSection} />
    </ThemeProvider>
  );
};

describe('Navigation Component', () => {
  beforeEach(() => {
    // Mock scrollIntoView
    Element.prototype.scrollIntoView = vi.fn();
    
    // Mock matchMedia
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  describe('Basic Rendering', () => {
    it('should render all navigation links', () => {
      renderNavigation();

      mockSections.forEach((section) => {
        const links = screen.getAllByText(section.label);
        expect(links.length).toBeGreaterThan(0);
      });
    });

    it('should render the brand/logo', () => {
      renderNavigation();
      expect(screen.getByText('QA Portfolio')).toBeInTheDocument();
    });

    it('should render theme toggle button', () => {
      renderNavigation();
      const themeButtons = screen.getAllByLabelText(/Switch to (dark|light) mode/);
      expect(themeButtons.length).toBeGreaterThan(0);
    });
  });

  describe('Active Section Highlighting', () => {
    it('should highlight the active section', () => {
      renderNavigation('skills');

      // Find all "Skills" links (desktop and mobile)
      const skillsLinks = screen.getAllByText('Skills');
      
      // At least one should have the active class
      const hasActiveLink = skillsLinks.some((link) => {
        return link.className.includes('text-blue-600') || 
               link.className.includes('dark:text-blue-400');
      });
      
      expect(hasActiveLink).toBe(true);
    });

    it('should not highlight inactive sections', () => {
      renderNavigation('hero');

      const aboutLinks = screen.getAllByText('About');
      
      // Check that About links don't have active styling
      aboutLinks.forEach((link) => {
        // Active links have bg-blue-50 or bg-blue-900/30
        expect(link.className).not.toMatch(/bg-blue-50|bg-blue-900/);
      });
    });

    it('should update highlighting when active section changes', () => {
      const { rerender } = render(
        <ThemeProvider>
          <Navigation sections={mockSections} activeSection="hero" />
        </ThemeProvider>
      );

      // Initially hero is active
      const heroLinks = screen.getAllByText('Home');
      expect(heroLinks.some(link => link.className.includes('text-blue-600'))).toBe(true);

      // Change active section to about
      rerender(
        <ThemeProvider>
          <Navigation sections={mockSections} activeSection="about" />
        </ThemeProvider>
      );

      // Now about should be active
      const aboutLinks = screen.getAllByText('About');
      expect(aboutLinks.some(link => link.className.includes('text-blue-600'))).toBe(true);
    });
  });

  describe('Responsive Behavior', () => {
    it('should show hamburger menu button on mobile', () => {
      renderNavigation();
      
      const menuButton = screen.getByLabelText(/Open menu|Close menu/);
      expect(menuButton).toBeInTheDocument();
    });

    it('should toggle mobile menu when hamburger is clicked', async () => {
      renderNavigation();
      
      const menuButton = screen.getByLabelText(/Open menu|Close menu/);
      
      // Get the mobile menu container (the div with transition-all class)
      const nav = menuButton.closest('nav');
      const mobileMenuContainer = nav?.querySelector('.md\\:hidden.transition-all');
      
      // Initially menu should be closed (opacity-0)
      expect(mobileMenuContainer?.className).toContain('opacity-0');
      
      // Click to open
      fireEvent.click(menuButton);
      
      await waitFor(() => {
        expect(mobileMenuContainer?.className).toContain('opacity-100');
      });
      
      // Click to close
      fireEvent.click(menuButton);
      
      await waitFor(() => {
        expect(mobileMenuContainer?.className).toContain('opacity-0');
      });
    });

    it('should close mobile menu when a link is clicked', async () => {
      renderNavigation();
      
      const menuButton = screen.getByLabelText(/Open menu|Close menu/);
      const nav = menuButton.closest('nav');
      const mobileMenuContainer = nav?.querySelector('.md\\:hidden.transition-all');
      
      // Open menu
      fireEvent.click(menuButton);
      
      await waitFor(() => {
        expect(mobileMenuContainer?.className).toContain('opacity-100');
      });
      
      // Click a navigation link in the mobile menu
      const aboutLinks = screen.getAllByText('About');
      const mobileAboutLink = aboutLinks.find(link => 
        link.className.includes('block') // Mobile links have 'block' class
      );
      
      if (mobileAboutLink) {
        fireEvent.click(mobileAboutLink);
        
        await waitFor(() => {
          expect(mobileMenuContainer?.className).toContain('opacity-0');
        });
      }
    });
  });

  describe('Theme Toggle', () => {
    it('should toggle theme when theme button is clicked', () => {
      renderNavigation();
      
      // Get initial theme icon (should be Moon for light mode)
      const initialIcon = document.querySelector('.lucide-moon');
      expect(initialIcon).toBeInTheDocument();
      
      // Click theme toggle
      const themeButtons = screen.getAllByLabelText(/Switch to (dark|light) mode/);
      fireEvent.click(themeButtons[0]);
      
      // After toggle, should show Sun icon (dark mode)
      const sunIcon = document.querySelector('.lucide-sun');
      expect(sunIcon).toBeInTheDocument();
    });
  });

  describe('Scroll Behavior', () => {
    it('should call scrollIntoView when navigation link is clicked', () => {
      // Mock querySelector to return an element with scrollIntoView
      const mockElement = document.createElement('div');
      mockElement.scrollIntoView = vi.fn();
      vi.spyOn(document, 'querySelector').mockReturnValue(mockElement);
      
      renderNavigation();
      
      const aboutLinks = screen.getAllByText('About');
      fireEvent.click(aboutLinks[0]);
      
      expect(mockElement.scrollIntoView).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start',
      });
    });

    it('should change header background when scrolled', async () => {
      renderNavigation();
      
      const header = screen.getByRole('banner');
      
      // Initially should be transparent
      expect(header.className).toContain('bg-transparent');
      
      // Simulate scroll
      Object.defineProperty(window, 'scrollY', { value: 100, writable: true });
      fireEvent.scroll(window);
      
      await waitFor(() => {
        expect(header.className).toMatch(/bg-white\/90|bg-gray-900\/90/);
      });
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels for buttons', () => {
      renderNavigation();
      
      expect(screen.getByLabelText(/Open menu|Close menu/)).toBeInTheDocument();
      expect(screen.getAllByLabelText(/Switch to (dark|light) mode/).length).toBeGreaterThan(0);
    });

    it('should have aria-expanded attribute on menu button', () => {
      renderNavigation();
      
      const menuButton = screen.getByLabelText(/Open menu|Close menu/);
      expect(menuButton).toHaveAttribute('aria-expanded');
    });

    it('should update aria-expanded when menu is toggled', async () => {
      renderNavigation();
      
      const menuButton = screen.getByLabelText(/Open menu|Close menu/);
      
      // Initially closed
      expect(menuButton.getAttribute('aria-expanded')).toBe('false');
      
      // Open menu
      fireEvent.click(menuButton);
      
      await waitFor(() => {
        expect(menuButton.getAttribute('aria-expanded')).toBe('true');
      });
    });
  });
});
