import EmbeddedForm from './EmbeddedForm';

interface DonateFormProps {
  formUrl: string;
  buttonGradientClass?: string;
}

export default function DonateForm({ formUrl }: DonateFormProps) {
  return (
    <div className="rounded-2xl bg-white/80 p-8 shadow-lg">
      <EmbeddedForm formUrl={formUrl} />
      {formUrl && (
        <p className="mt-4 text-center text-sm text-gray-600">
          We'll reach out to coordinate a pickup or drop-off time.
        </p>
      )}
    </div>
  );
}
