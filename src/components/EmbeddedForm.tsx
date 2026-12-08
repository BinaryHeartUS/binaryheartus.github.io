import { lazy, Suspense } from 'react';
import '@binaryheartus/forms-renderer/style.css';

interface EmbeddedFormProps {
  formUrl: string;
}

const PublicForm = lazy(() =>
  import('@binaryheartus/forms-renderer').then(({ PublicForm }) => ({
    default: PublicForm
  }))
);

const formsHosts = new Set(['forms.binaryheart.org', 'forms.binaryheart.dev']);

function getPublicForm(formUrl: string) {
  try {
    const url = new URL(formUrl);
    const match = /^\/forms\/([^/]+)\/?$/.exec(url.pathname);
    if (
      url.protocol !== 'https:' ||
      !formsHosts.has(url.hostname) ||
      !match
    ) {
      return null;
    }

    return {
      apiOrigin: url.origin,
      formId: decodeURIComponent(match[1])
    };
  } catch {
    return null;
  }
}

export default function EmbeddedForm({ formUrl }: EmbeddedFormProps) {
  if (!formUrl) {
    return (
      <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800" role="status">
        This form is not configured yet.
      </p>
    );
  }

  const form = getPublicForm(formUrl);
  if (!form) {
    return (
      <p className="rounded-lg bg-red-50 p-4 text-sm text-red-800" role="alert">
        This form link is invalid. Please contact the site administrator.
      </p>
    );
  }

  return (
    <Suspense
      fallback={
        <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-700" role="status">
          Loading form...
        </p>
      }
    >
      <PublicForm formId={form.formId} apiOrigin={form.apiOrigin} />
    </Suspense>
  );
}
