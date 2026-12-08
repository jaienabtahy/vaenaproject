import React, { useEffect, useState } from 'react';
import { FirebaseError } from 'firebase/app';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  AUDIT_VALIDATION,
  OperationType,
  db,
  handleFirestoreError,
} from '../firebase';
import { AuditFormData } from '../types';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_FORM_DATA: AuditFormData = {
  fullName: '',
  email: '',
  phone: '',
  businessName: '',
  primaryChallenge: AUDIT_VALIDATION.challenges[0],
  industry: AUDIT_VALIDATION.industries[0],
  notes: '',
};

export const AuditModal: React.FC<AuditModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<AuditFormData>(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] =
    useState<AuditFormData | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  if (fatalError) {
    throw fatalError;
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setSubmitted(false);
      setSubmittedSnapshot(null);
      setErrorMessage(null);
      setIsSubmitting(false);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const buildSmsHref = (data: AuditFormData) => {
    const lines = [
      `Hi Vaena, we just submitted an audit request.`,
      `Name: ${data.fullName}`,
      `Business: ${data.businessName}`,
      `Industry: ${data.industry}`,
      `Bottleneck: ${data.primaryChallenge}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
    ];
    if (data.notes.trim()) {
      lines.push(`Notes: ${data.notes.trim()}`);
    }
    return `sms:+16464048118?&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const fullName = formData.fullName.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const businessName = formData.businessName.trim();
    const notes = formData.notes.trim();

    if (
      fullName.length < AUDIT_VALIDATION.fullNameMin ||
      fullName.length > AUDIT_VALIDATION.fullNameMax
    ) {
      setErrorMessage('Please enter your name (up to 100 characters).');
      return;
    }

    if (
      email.length < AUDIT_VALIDATION.emailMin ||
      email.length > AUDIT_VALIDATION.emailMax ||
      !AUDIT_VALIDATION.emailPattern.test(email)
    ) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    if (
      phone.length < AUDIT_VALIDATION.phoneMin ||
      phone.length > AUDIT_VALIDATION.phoneMax
    ) {
      setErrorMessage('Please enter a valid phone number (7–30 characters).');
      return;
    }

    if (
      businessName.length < AUDIT_VALIDATION.businessNameMin ||
      businessName.length > AUDIT_VALIDATION.businessNameMax
    ) {
      setErrorMessage('Please enter your business name (up to 120 characters).');
      return;
    }

    if (notes.length > AUDIT_VALIDATION.notesMax) {
      setErrorMessage('Notes must be 1,000 characters or fewer.');
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, 'auditRequests'), {
        fullName,
        email,
        phone,
        businessName,
        primaryChallenge: formData.primaryChallenge,
        industry: formData.industry,
        notes,
        status: 'new',
        createdAt: serverTimestamp(),
      });

      const savedCopy: AuditFormData = {
        ...formData,
        fullName,
        email,
        phone,
        businessName,
        notes,
      };
      setSubmittedSnapshot(savedCopy);
      setSubmitted(true);
      setFormData(INITIAL_FORM_DATA);
    } catch (error) {
      if (
        error instanceof FirebaseError &&
        (error.code === 'unavailable' ||
          error.message.includes('the client is offline'))
      ) {
        setErrorMessage(
          'Unable to submit while offline. Please try again, text (646) 404-8118, or email info@vaena.org.'
        );
      } else {
        try {
          handleFirestoreError(error, OperationType.CREATE, 'auditRequests');
        } catch (wrappedError) {
          setFatalError(
            wrappedError instanceof Error
              ? wrappedError
              : new Error(String(wrappedError))
          );
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const summaryData = submittedSnapshot ?? formData;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-modal-title"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        {!submitted ? (
          <div>
            <div className="modal-header">
              <span className="title-icon"></span>
              <h3 id="audit-modal-title">Book Your Free Operational Audit</h3>
            </div>
            <p className="modal-subtitle">
              Tell us about your business and we&apos;ll send over a personalized
              plan for finding more clients and catching every call.
            </p>

            <form onSubmit={handleSubmit} className="audit-form">
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  required
                  maxLength={AUDIT_VALIDATION.fullNameMax}
                  placeholder="e.g. Alex Mercer"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Work Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    maxLength={AUDIT_VALIDATION.emailMax}
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    maxLength={AUDIT_VALIDATION.phoneMax}
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="businessName">Company / Business Name</label>
                <input
                  id="businessName"
                  type="text"
                  required
                  maxLength={AUDIT_VALIDATION.businessNameMax}
                  placeholder="e.g. Apex Legal Services"
                  value={formData.businessName}
                  onChange={(e) =>
                    setFormData({ ...formData, businessName: e.target.value })
                  }
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="primaryChallenge">Primary Bottleneck</label>
                  <select
                    id="primaryChallenge"
                    value={formData.primaryChallenge}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        primaryChallenge: e.target.value,
                      })
                    }
                  >
                    {AUDIT_VALIDATION.challenges.map((challenge) => (
                      <option key={challenge} value={challenge}>
                        {challenge}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="industry">Industry</label>
                  <select
                    id="industry"
                    value={formData.industry}
                    onChange={(e) =>
                      setFormData({ ...formData, industry: e.target.value })
                    }
                  >
                    {AUDIT_VALIDATION.industries.map((industry) => (
                      <option key={industry} value={industry}>
                        {industry}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="notes">
                  Additional Operational Context (Optional)
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  maxLength={AUDIT_VALIDATION.notesMax}
                  placeholder="Tell us about how customers reach you today or where leads slip through..."
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                />
              </div>

              {errorMessage && (
                <p className="modal-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="button modal-submit-button"
              >
                {isSubmitting ? 'Submitting...' : 'Request Free Audit'}
              </button>
            </form>
          </div>
        ) : (
          <div className="modal-success">
            <div className="success-icon">&#10003;</div>
            <h3>Audit Request Received</h3>
            <p>
              Thank you, <strong>{summaryData.fullName}</strong>. Your audit
              request for <strong>{summaryData.businessName}</strong> (
              {summaryData.industry}) has been saved and our team will reach out
              shortly.
            </p>
            <p className="success-subtext">
              Need an immediate reply? Call or text{' '}
              <span className="modal-phone-highlight">(646) 404-8118</span> or
              email{' '}
              <a
                href="mailto:info@vaena.org"
                className="modal-phone-highlight modal-inline-link"
              >
                info@vaena.org
              </a>
              .
            </p>
            <div className="modal-success-actions">
              <button
                type="button"
                className="button modal-submit-button"
                onClick={onClose}
              >
                Back to Overview
              </button>
              <a
                href={buildSmsHref(summaryData)}
                className="button lets-talk-button"
              >
                Text Us Directly
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
