import React, { useState } from 'react';
import { SectionMarker } from './SectionMarker';
import { useReveal } from '../hooks/useReveal';
import { LeadError, submitZipTrial } from '../leads';
import { IS_PREVIEW } from '../config';
import { ZIP_PATTERN } from '../validation';

const PERKS = ['Free trial', '$50/month after', 'Texts to your phone'];

export const ZipFeedSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ phone: string; zip: string } | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const p = phone.trim();
    const z = zip.trim();
    const digits = p.replace(/\D/g, '');
    if (digits.length < 10 || p.length > 30) {
      setError('Please enter your mobile number, with area code.');
      return;
    }
    if (!ZIP_PATTERN.test(z)) {
      setError('Please enter a 5-digit NYC ZIP code.');
      return;
    }
    setError(null);
    setBusy(true);
    try {
      await submitZipTrial({ phone: p, zip: z });
      setDone({ phone: p, zip: z });
      setPhone('');
      setZip('');
    } catch (err) {
      setError(
        err instanceof LeadError
          ? err.message
          : "That didn't go through. Text (347) 294-7083 and we will set you up."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      id="realtors"
      ref={ref}
      className={`ed-section reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ed-container zip-grid">
        <div className="zip-copy">
          <SectionMarker number={4} label="FOR REALTORS" />
          <h2 className="ed-heading">
            KNOW YOUR <span className="ed-italic">zip</span> FIRST.
          </h2>
          <p className="ed-subline">
            Automatic updates on what&apos;s happening in your ZIP code, sent straight
            to your phone. Start free, then $50 a month.
          </p>
          <div className="ed-pills">
            {PERKS.map((p) => (
              <span key={p} className="ed-pill">
                {p}
              </span>
            ))}
          </div>
        </div>

        <div className="ed-glass-card zip-card">
          {!done ? (
            <form onSubmit={onSubmit} className="audit-form" noValidate>
              <h3 className="zip-card-title">Free ZIP feed trial</h3>
              <div className="form-group">
                <label htmlFor="zipPhone">Mobile number</label>
                <input
                  id="zipPhone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={30}
                  placeholder="(718) 555-0123"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="zipCode">ZIP code</label>
                <input
                  id="zipCode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  placeholder="11418"
                  value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))}
                />
              </div>
              {error && (
                <p className="modal-error" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" disabled={busy} className="button modal-submit-button">
                {busy ? 'Starting...' : 'Start my free trial'}
              </button>
              <p className="zip-fine">
                By signing up you agree to get texts from Vaena about your ZIP.
                Msg &amp; data rates may apply. Reply STOP to cancel.
              </p>
            </form>
          ) : (
            <div className="zip-done" role="status">
              <div className="success-icon">&#10003;</div>
              <h3 className="zip-card-title">You&apos;re in.</h3>
              <p>
                We&apos;ll text <strong>{done.phone}</strong> to start your{' '}
                <strong>{done.zip}</strong> feed.
              </p>
              {IS_PREVIEW && (
                <p className="preview-note">Preview only: nothing was sent or saved.</p>
              )}
              <button type="button" className="contact-audit-link" onClick={() => setDone(null)}>
                Add another ZIP
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
