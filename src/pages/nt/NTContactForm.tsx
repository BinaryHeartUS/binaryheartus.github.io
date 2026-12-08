import { useState } from 'react';
import {
  NT_CONTACT_GOOGLE_FORM_FIELD_IDS,
  NT_CONTACT_GOOGLE_FORM_URL,
} from './ntContactConfig';

interface NTContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

const EMPTY_FORM: NTContactFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
};

export default function NTContactForm() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const formBody = new URLSearchParams({
      [NT_CONTACT_GOOGLE_FORM_FIELD_IDS.firstName]: formData.firstName,
      [NT_CONTACT_GOOGLE_FORM_FIELD_IDS.lastName]: formData.lastName,
      [NT_CONTACT_GOOGLE_FORM_FIELD_IDS.email]: formData.email,
      [NT_CONTACT_GOOGLE_FORM_FIELD_IDS.phone]: formData.phone,
      [NT_CONTACT_GOOGLE_FORM_FIELD_IDS.message]: formData.message,
    });

    try {
      await fetch(NT_CONTACT_GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
      });
      setSubmitStatus('success');
      setFormData(EMPTY_FORM);
    } catch (error) {
      console.error('Error submitting New Trier contact form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white/80 p-8 shadow-lg">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Send us a message</h2>

      {submitStatus === 'success' && (
        <p className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800" role="status">
          Message sent successfully. We&apos;ll get back to you soon.
        </p>
      )}
      {submitStatus === 'error' && (
        <p className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800" role="alert">
          There was an error sending your message. Please try again.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="nt-contact-firstName" className="mb-2 block text-sm font-semibold text-gray-900">First name</label>
            <input id="nt-contact-firstName" name="firstName" required value={formData.firstName} onChange={handleChange} autoComplete="given-name" className="block w-full rounded-lg border-0 py-3 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600" />
          </div>
          <div>
            <label htmlFor="nt-contact-lastName" className="mb-2 block text-sm font-semibold text-gray-900">Last name</label>
            <input id="nt-contact-lastName" name="lastName" required value={formData.lastName} onChange={handleChange} autoComplete="family-name" className="block w-full rounded-lg border-0 py-3 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600" />
          </div>
        </div>

        <div>
          <label htmlFor="nt-contact-email" className="mb-2 block text-sm font-semibold text-gray-900">Email</label>
          <input id="nt-contact-email" name="email" type="email" required value={formData.email} onChange={handleChange} autoComplete="email" className="block w-full rounded-lg border-0 py-3 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600" />
        </div>

        <div>
          <label htmlFor="nt-contact-phone" className="mb-2 block text-sm font-semibold text-gray-900">Phone number</label>
          <input id="nt-contact-phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} autoComplete="tel" className="block w-full rounded-lg border-0 py-3 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600" />
        </div>

        <div>
          <label htmlFor="nt-contact-message" className="mb-2 block text-sm font-semibold text-gray-900">Message</label>
          <textarea id="nt-contact-message" name="message" rows={5} required value={formData.message} onChange={handleChange} className="block w-full resize-none rounded-lg border-0 py-3 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600" />
        </div>

        <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-lg transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50">
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
