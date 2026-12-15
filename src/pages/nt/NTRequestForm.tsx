import { useState } from 'react';
import {
  NT_REQUEST_GOOGLE_FORM_FIELD_IDS,
  NT_REQUEST_GOOGLE_FORM_URL,
} from './ntRequestConfig';

interface NTRequestFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  organization: string;
  location: string;
  details: string;
}

const EMPTY_FORM: NTRequestFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  organization: '',
  location: '',
  details: '',
};

export default function NTRequestForm() {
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
      [NT_REQUEST_GOOGLE_FORM_FIELD_IDS.firstName]: formData.firstName,
      [NT_REQUEST_GOOGLE_FORM_FIELD_IDS.lastName]: formData.lastName,
      [NT_REQUEST_GOOGLE_FORM_FIELD_IDS.email]: formData.email,
      [NT_REQUEST_GOOGLE_FORM_FIELD_IDS.phone]: formData.phone,
      [NT_REQUEST_GOOGLE_FORM_FIELD_IDS.organization]: formData.organization,
      [NT_REQUEST_GOOGLE_FORM_FIELD_IDS.location]: formData.location,
      [NT_REQUEST_GOOGLE_FORM_FIELD_IDS.details]: formData.details,
    });

    try {
      await fetch(NT_REQUEST_GOOGLE_FORM_URL, {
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
      console.error('Error submitting New Trier request form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rounded-2xl bg-white/80 p-8 shadow-lg">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Request Technology</h2>

      {submitStatus === 'success' && (
        <p className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800" role="status">
          Request submitted successfully. We&apos;ll be in touch soon.
        </p>
      )}
      {submitStatus === 'error' && (
        <p className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800" role="alert">
          There was an error submitting your request. Please try again.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="nt-request-firstName" className="mb-2 block text-sm font-medium text-gray-900">First name</label>
            <input id="nt-request-firstName" name="firstName" required value={formData.firstName} onChange={handleChange} autoComplete="given-name" className="w-full rounded-lg border-gray-300 px-4 py-2.5 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
          <div>
            <label htmlFor="nt-request-lastName" className="mb-2 block text-sm font-medium text-gray-900">Last name</label>
            <input id="nt-request-lastName" name="lastName" required value={formData.lastName} onChange={handleChange} autoComplete="family-name" className="w-full rounded-lg border-gray-300 px-4 py-2.5 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="nt-request-email" className="mb-2 block text-sm font-medium text-gray-900">Email</label>
            <input id="nt-request-email" name="email" type="email" required value={formData.email} onChange={handleChange} autoComplete="email" className="w-full rounded-lg border-gray-300 px-4 py-2.5 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
          <div>
            <label htmlFor="nt-request-phone" className="mb-2 block text-sm font-medium text-gray-900">Phone number</label>
            <input id="nt-request-phone" name="phone" type="tel" required value={formData.phone} onChange={handleChange} autoComplete="tel" className="w-full rounded-lg border-gray-300 px-4 py-2.5 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
        </div>

        <div>
          <label htmlFor="nt-request-organization" className="mb-2 block text-sm font-medium text-gray-900">Organization name (if applicable)</label>
          <textarea id="nt-request-organization" name="organization" rows={2} value={formData.organization} onChange={handleChange} className="w-full rounded-lg border-gray-300 px-4 py-2.5 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
        </div>

        <div>
          <label htmlFor="nt-request-location" className="mb-2 block text-sm font-medium text-gray-900">Where are you or your group/organization based?</label>
          <textarea id="nt-request-location" name="location" rows={3} required value={formData.location} onChange={handleChange} className="w-full rounded-lg border-gray-300 px-4 py-2.5 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
        </div>

        <div>
          <label htmlFor="nt-request-details" className="mb-2 block text-sm font-medium text-gray-900">Tell us more about you or your organization and how we can best help you.</label>
          <textarea id="nt-request-details" name="details" rows={5} required value={formData.details} onChange={handleChange} className="w-full rounded-lg border-gray-300 px-4 py-2.5 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
        </div>

        <button type="submit" disabled={isSubmitting} className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:from-rose-600 hover:to-pink-700 disabled:cursor-not-allowed disabled:opacity-50">
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>
    </section>
  );
}
