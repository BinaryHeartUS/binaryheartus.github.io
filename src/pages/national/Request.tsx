import { useEffect, useState } from 'react';
import BinaryHeartText from '../../components/BinaryHeartText';
import EmbeddedForm from '../../components/EmbeddedForm';
import NTRequestForm from '../nt/NTRequestForm';
import chaptersData from '../../data/chapters.json';
import chapterForms from '../../data/chapterForms.json';
import type { Chapter } from '../../types/chapters';
import {
  getCoordinatesFromZipCode,
  findNearestChapter,
  getChaptersWithLocation
} from '../../utils/locationHelpers';

export default function Request() {
  const [zipCode, setZipCode] = useState('');
  const [nearestChapter, setNearestChapter] = useState<Chapter | null>(null);
  const [isLookingUpZip, setIsLookingUpZip] = useState(false);
  const [hasResolvedZip, setHasResolvedZip] = useState(false);
  const [zipLookupFailed, setZipLookupFailed] = useState(false);

  useEffect(() => {
    const cleanZip = zipCode.trim();
    if (!/^\d{5}$/.test(cleanZip)) {
      setNearestChapter(null);
      setIsLookingUpZip(false);
      setHasResolvedZip(false);
      setZipLookupFailed(false);
      return;
    }

    let active = true;
    setNearestChapter(null);
    setIsLookingUpZip(true);
    setHasResolvedZip(false);
    setZipLookupFailed(false);

    const timeoutId = window.setTimeout(async () => {
      try {
        const coordinates = await getCoordinatesFromZipCode(cleanZip);
        if (!active) return;

        if (coordinates) {
          const chapters = getChaptersWithLocation(
            chaptersData.higherEducation as Chapter[],
            chaptersData.highSchool as Chapter[]
          );
          const nearest = findNearestChapter(coordinates, chapters);
          setNearestChapter(nearest);
          setZipLookupFailed(!nearest);
        } else {
          setZipLookupFailed(true);
        }
        setHasResolvedZip(true);
      } catch (error) {
        console.error('Error looking up zip code:', error);
        if (active) {
          setZipLookupFailed(true);
          setHasResolvedZip(true);
        }
      } finally {
        if (active) setIsLookingUpZip(false);
      }
    }, 500);

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
    };
  }, [zipCode]);

  const nearestChapterFormUrl = nearestChapter?.shortName
    ? Object.entries(chapterForms).find(([key]) => key === nearestChapter.shortName)?.[1].requestForm.formUrl ?? ''
    : '';
  const isNtRequest = nearestChapter?.shortName === 'NT';
  const hasNearestChapterRequestForm = isNtRequest || Boolean(nearestChapterFormUrl);
  const requestFormUrl = isNtRequest
    ? ''
    : nearestChapterFormUrl || chapterForms.national.requestForm.formUrl;
  const hasRequestForm = isNtRequest || Boolean(requestFormUrl);

  return (
    <main className="grow relative z-10">
      <div className="relative isolate overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-10 sm:pb-16 lg:px-8 lg:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-6">
              Request Tech from <BinaryHeartText />
            </h1>
            <p className="text-xl leading-8 text-gray-700">
              Enter your zip code to find your nearest BinaryHeart chapter.
            </p>
          </div>
        </div>
      </div>

      <div className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-3xl space-y-6 px-6 lg:px-8">
          <section className="mx-auto w-full max-w-sm rounded-2xl bg-white/80 p-8 shadow-lg">
            <label htmlFor="zipCode" className="mb-2 block text-center text-sm font-medium text-gray-900">
              Zip code (this helps us route your request)
            </label>
            <input
              type="text"
              id="zipCode"
              name="zipCode"
              inputMode="numeric"
              autoComplete="postal-code"
              pattern="[0-9]{5}"
              maxLength={5}
              placeholder="60614"
              value={zipCode}
              onChange={(event) => setZipCode(event.target.value.replace(/\D/g, ''))}
              aria-describedby="zip-routing-status"
              className="mx-auto block w-full max-w-xs rounded-lg border-gray-300 px-4 py-2.5 text-center shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
            <div id="zip-routing-status" className="mt-3 text-center text-sm" aria-live="polite">
              {isLookingUpZip && (
                <p className="text-gray-600">Finding the closest chapter...</p>
              )}
              {!isLookingUpZip && hasResolvedZip && zipLookupFailed && (
                <p className="text-amber-700">
                  We couldn't find a chapter for that ZIP code. The National request form will be used.
                </p>
              )}
              {!isLookingUpZip && hasResolvedZip && nearestChapter && hasNearestChapterRequestForm && (
                <p className="flex justify-center">
                  <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-green-50 px-3 py-1 font-medium text-green-800">
                    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {nearestChapter.name}
                  </span>
                </p>
              )}
              {!isLookingUpZip && hasResolvedZip && nearestChapter && !hasNearestChapterRequestForm && (
                <p className="text-amber-700">
                  {nearestChapter.name} doesn't have a request form configured yet. The National request form will be used.
                </p>
              )}
              {!isLookingUpZip && hasResolvedZip && !hasRequestForm && (
                <p className="mt-2 text-gray-700">
                  The request form is not configured yet. Please check back soon.
                </p>
              )}
              {!isLookingUpZip && !hasResolvedZip && zipCode.length > 0 && zipCode.length < 5 && (
                <p className="text-gray-600">Enter a 5-digit ZIP code to find your request form.</p>
              )}
            </div>
          </section>

          {!isLookingUpZip && hasResolvedZip && isNtRequest && <NTRequestForm />}
          {!isLookingUpZip && hasResolvedZip && !isNtRequest && requestFormUrl && (
            <section className="rounded-2xl bg-white/80 p-8 shadow-lg">
              <EmbeddedForm formUrl={requestFormUrl} />
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
