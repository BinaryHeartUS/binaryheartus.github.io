import EmbeddedForm from './EmbeddedForm';

interface ContactFormProps {
  formUrl: string;
  buttonGradientClass?: string;
}

export default function ContactForm({ formUrl }: ContactFormProps) {
  return (
    <div className="rounded-2xl bg-white/80 p-8 shadow-lg">
      <EmbeddedForm formUrl={formUrl} />
    </div>
  );
}
