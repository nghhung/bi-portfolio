import { ContactForm } from './ContactForm';
import type { ContactFormData } from '../types';

/**
 * Demo component to showcase ContactForm functionality
 * This can be used for manual testing and demonstration
 */
export function ContactFormDemo() {
  const handleSubmit = async (data: ContactFormData) => {
    // Simulate API call
    console.log('Form submitted with data:', data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Contact Form Demo
        </h1>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <ContactForm onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
}
