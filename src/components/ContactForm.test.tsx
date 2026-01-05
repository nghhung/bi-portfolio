import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import * as fc from 'fast-check';
import { ContactForm } from './ContactForm';
import type { ContactFormData } from '../types';

// Arbitraries for generating test data
const emptyString = fc.constant('');
const whitespaceString = fc.stringMatching(/^\s+$/);
const invalidEmail = fc.oneof(
  fc.constant('notanemail'),
  fc.constant('missing@domain'),
  fc.constant('@nodomain.com'),
  fc.constant('no-at-sign.com'),
  fc.constant('spaces in@email.com'),
  fc.constant('double@@email.com')
);

// Generate invalid form data (at least one field is invalid)
const invalidFormDataArbitrary = fc.record({
  name: fc.oneof(emptyString, whitespaceString, fc.string({ minLength: 1 })),
  email: fc.oneof(emptyString, whitespaceString, invalidEmail, fc.emailAddress()),
  subject: fc.oneof(emptyString, whitespaceString, fc.string({ minLength: 1 })),
  message: fc.oneof(emptyString, whitespaceString, fc.string({ minLength: 1 })),
}).filter((data) => {
  // Ensure at least one field is invalid
  const nameInvalid = !data.name.trim();
  const emailInvalid = !data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
  const subjectInvalid = !data.subject.trim();
  const messageInvalid = !data.message.trim();
  
  return nameInvalid || emailInvalid || subjectInvalid || messageInvalid;
}) as fc.Arbitrary<ContactFormData>;

describe('ContactForm', () => {
  describe('Property 4: Contact Form Validation', () => {
    it('should display validation errors and prevent submission for any invalid form input', () => {
      // Feature: qa-portfolio-website, Property 4: Contact Form Validation
      // Validates: Requirements 7.3, 7.5
      
      fc.assert(
        fc.property(invalidFormDataArbitrary, (formData) => {
          const mockOnSubmit = vi.fn().mockResolvedValue(undefined);
          const { container, unmount } = render(
            <ContactForm onSubmit={mockOnSubmit} />
          );
          
          try {
            // Fill in the form fields
            const nameInput = container.querySelector('#name') as HTMLInputElement;
            const emailInput = container.querySelector('#email') as HTMLInputElement;
            const subjectInput = container.querySelector('#subject') as HTMLInputElement;
            const messageInput = container.querySelector('#message') as HTMLTextAreaElement;
            const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
            
            expect(nameInput).toBeTruthy();
            expect(emailInput).toBeTruthy();
            expect(subjectInput).toBeTruthy();
            expect(messageInput).toBeTruthy();
            expect(submitButton).toBeTruthy();
            
            // Set form values
            fireEvent.change(nameInput, { target: { value: formData.name } });
            fireEvent.change(emailInput, { target: { value: formData.email } });
            fireEvent.change(subjectInput, { target: { value: formData.subject } });
            fireEvent.change(messageInput, { target: { value: formData.message } });
            
            // Submit the form
            fireEvent.submit(submitButton.closest('form')!);
            
            // Verify that onSubmit was NOT called (form submission prevented)
            expect(mockOnSubmit).not.toHaveBeenCalled();
            
            // Verify that error messages are displayed
            const nameInvalid = !formData.name.trim();
            const emailInvalid = !formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
            const subjectInvalid = !formData.subject.trim();
            const messageInvalid = !formData.message.trim();
            
            // Check for specific error messages based on validation rules
            if (nameInvalid) {
              expect(container.textContent).toContain('Name is required');
            }
            
            if (emailInvalid) {
              if (!formData.email.trim()) {
                expect(container.textContent).toContain('Email is required');
              } else {
                expect(container.textContent).toContain('Please enter a valid email');
              }
            }
            
            if (subjectInvalid) {
              expect(container.textContent).toContain('Subject is required');
            }
            
            if (messageInvalid) {
              expect(container.textContent).toContain('Message is required');
            }
            
            // Verify error summary is displayed
            expect(container.textContent).toContain('Please fix the following errors');
          } finally {
            unmount();
          }
        }),
        { numRuns: 100 }
      );
    });

    it('should display "Name is required" for empty name', () => {
      const mockOnSubmit = vi.fn().mockResolvedValue(undefined);
      const { container } = render(<ContactForm onSubmit={mockOnSubmit} />);
      
      const nameInput = container.querySelector('#name') as HTMLInputElement;
      const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
      
      fireEvent.change(nameInput, { target: { value: '' } });
      fireEvent.submit(submitButton.closest('form')!);
      
      expect(container.textContent).toContain('Name is required');
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });

    it('should display "Email is required" for empty email', () => {
      const mockOnSubmit = vi.fn().mockResolvedValue(undefined);
      const { container } = render(<ContactForm onSubmit={mockOnSubmit} />);
      
      const emailInput = container.querySelector('#email') as HTMLInputElement;
      const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
      
      fireEvent.change(emailInput, { target: { value: '' } });
      fireEvent.submit(submitButton.closest('form')!);
      
      expect(container.textContent).toContain('Email is required');
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });

    it('should display "Please enter a valid email" for invalid email format', () => {
      const mockOnSubmit = vi.fn().mockResolvedValue(undefined);
      const { container } = render(<ContactForm onSubmit={mockOnSubmit} />);
      
      const emailInput = container.querySelector('#email') as HTMLInputElement;
      const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
      
      fireEvent.change(emailInput, { target: { value: 'notanemail' } });
      fireEvent.submit(submitButton.closest('form')!);
      
      expect(container.textContent).toContain('Please enter a valid email');
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });

    it('should display "Subject is required" for empty subject', () => {
      const mockOnSubmit = vi.fn().mockResolvedValue(undefined);
      const { container } = render(<ContactForm onSubmit={mockOnSubmit} />);
      
      const subjectInput = container.querySelector('#subject') as HTMLInputElement;
      const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
      
      fireEvent.change(subjectInput, { target: { value: '' } });
      fireEvent.submit(submitButton.closest('form')!);
      
      expect(container.textContent).toContain('Subject is required');
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });

    it('should display "Message is required" for empty message', () => {
      const mockOnSubmit = vi.fn().mockResolvedValue(undefined);
      const { container } = render(<ContactForm onSubmit={mockOnSubmit} />);
      
      const messageInput = container.querySelector('#message') as HTMLTextAreaElement;
      const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
      
      fireEvent.change(messageInput, { target: { value: '' } });
      fireEvent.submit(submitButton.closest('form')!);
      
      expect(container.textContent).toContain('Message is required');
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });
  });
});
