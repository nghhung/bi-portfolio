import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import type { ContactFormData, FormValidationError } from '../types';
import { useLanguage } from '../hooks';

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void>;
}

export function ContactForm({ onSubmit }: ContactFormProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormValidationError[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = (): FormValidationError[] => {
    const validationErrors: FormValidationError[] = [];

    // Validate name
    if (!formData.name.trim()) {
      validationErrors.push({
        field: 'name',
        message: t('contact.validation.nameRequired'),
      });
    }

    // Validate email
    if (!formData.email.trim()) {
      validationErrors.push({
        field: 'email',
        message: t('contact.validation.emailRequired'),
      });
    } else {
      // Email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        validationErrors.push({
          field: 'email',
          message: t('contact.validation.emailInvalid'),
        });
      }
    }

    // Validate subject
    if (!formData.subject.trim()) {
      validationErrors.push({
        field: 'subject',
        message: t('contact.validation.subjectRequired'),
      });
    }

    // Validate message
    if (!formData.message.trim()) {
      validationErrors.push({
        field: 'message',
        message: t('contact.validation.messageRequired'),
      });
    }

    return validationErrors;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors.length > 0) {
      setErrors((prev) => prev.filter((error) => error.field !== name));
    }

    // Clear success state when user starts editing
    if (isSuccess) {
      setIsSuccess(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate form
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Submit form
    setIsSubmitting(true);
    setErrors([]);

    try {
      await onSubmit(formData);
      setIsSuccess(true);
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch {
      setErrors([
        {
          field: 'name',
          message: 'Failed to send message. Please try again.',
        },
      ]);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldError = (field: keyof ContactFormData): string | undefined => {
    return errors.find((error) => error.field === field)?.message;
  };

  const hasFieldError = (field: keyof ContactFormData): boolean => {
    return errors.some((error) => error.field === field);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Success Message */}
      {isSuccess && (
        <div
          className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
          role="alert"
          aria-live="polite"
        >
          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
          <p className="text-green-800 dark:text-green-200 font-medium">
            {t('contact.form.success')}
          </p>
        </div>
      )}

      {/* Error Summary */}
      {errors.length > 0 && !isSuccess && (
        <div
          className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
          role="alert"
          aria-live="assertive"
        >
          <p className="text-red-800 dark:text-red-200 font-medium mb-2">
            Please fix the following errors:
          </p>
          <ul className="list-disc list-inside text-sm text-red-700 dark:text-red-300 space-y-1">
            {errors.map((error, index) => (
              <li key={`${error.field}-${index}`}>{error.message}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Name Field */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          {t('contact.form.name')} <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-lg border ${
            hasFieldError('name')
              ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500'
          } bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 transition-colors`}
          placeholder={t('contact.form.namePlaceholder')}
          aria-invalid={hasFieldError('name')}
          aria-describedby={hasFieldError('name') ? 'name-error' : undefined}
        />
        {hasFieldError('name') && (
          <p
            id="name-error"
            className="mt-2 text-sm text-red-600 dark:text-red-400"
            role="alert"
          >
            {getFieldError('name')}
          </p>
        )}
      </div>

      {/* Email Field */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          {t('contact.form.email')} <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-lg border ${
            hasFieldError('email')
              ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500'
          } bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 transition-colors`}
          placeholder={t('contact.form.emailPlaceholder')}
          aria-invalid={hasFieldError('email')}
          aria-describedby={hasFieldError('email') ? 'email-error' : undefined}
        />
        {hasFieldError('email') && (
          <p
            id="email-error"
            className="mt-2 text-sm text-red-600 dark:text-red-400"
            role="alert"
          >
            {getFieldError('email')}
          </p>
        )}
      </div>

      {/* Subject Field */}
      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          {t('contact.form.subject')} <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-lg border ${
            hasFieldError('subject')
              ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500'
          } bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 transition-colors`}
          placeholder={t('contact.form.subjectPlaceholder')}
          aria-invalid={hasFieldError('subject')}
          aria-describedby={
            hasFieldError('subject') ? 'subject-error' : undefined
          }
        />
        {hasFieldError('subject') && (
          <p
            id="subject-error"
            className="mt-2 text-sm text-red-600 dark:text-red-400"
            role="alert"
          >
            {getFieldError('subject')}
          </p>
        )}
      </div>

      {/* Message Field */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          {t('contact.form.message')} <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={6}
          className={`w-full px-4 py-3 rounded-lg border ${
            hasFieldError('message')
              ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500'
          } bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 transition-colors resize-none`}
          placeholder={t('contact.form.messagePlaceholder')}
          aria-invalid={hasFieldError('message')}
          aria-describedby={
            hasFieldError('message') ? 'message-error' : undefined
          }
        />
        {hasFieldError('message') && (
          <p
            id="message-error"
            className="mt-2 text-sm text-red-600 dark:text-red-400"
            role="alert"
          >
            {getFieldError('message')}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
        aria-label={isSubmitting ? 'Sending message...' : 'Send message'}
      >
        {isSubmitting ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            <span>{t('contact.form.submit')}</span>
          </>
        )}
      </button>
    </form>
  );
}
