import React, { useState, useEffect } from 'react';
import { AuditFormData } from '../types';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuditModal: React.FC<AuditModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<AuditFormData>({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    primaryChallenge: 'Getting new clients (Find)',
    industry: 'Real estate',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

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
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const buildSmsHref = () => {
    const lines = [
      `Hi Jaien, I'd like a free audit for my business.`,
      `Name: ${formData.fullName}`,
      `Business: ${formData.businessName}`,
      `Industry: ${formData.industry}`,
      `Bottleneck: ${formData.primaryChallenge}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
    ];
    if (formData.notes.trim()) {
      lines.push(`Notes: ${formData.notes.trim()}`);
    }
    return `sms:+13474222073?&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const smsHref = buildSmsHref();
    const link = document.createElement('a');
    link.href = smsHref;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setSubmitted(true);
  };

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
              Tell me about your business and I&apos;ll send over a personalized plan for finding more clients and catching every call.
            </p>

            <form onSubmit={handleSubmit} className="audit-form">
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  required
                  placeholder="e.g. Alex Mercer"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Work Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="businessName">Company / Business Name</label>
                <input
                  id="businessName"
                  type="text"
                  required
                  placeholder="e.g. Apex Legal Services"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="primaryChallenge">Primary Bottleneck</label>
                  <select
                    id="primaryChallenge"
                    value={formData.primaryChallenge}
                    onChange={(e) => setFormData({ ...formData, primaryChallenge: e.target.value })}
                  >
                    <option value="Getting new clients (Find)">Getting new clients (Find)</option>
                    <option value="Missed calls & follow-ups (Catch)">Missed calls &amp; follow-ups (Catch)</option>
                    <option value="Website / Google / Instagram (Show)">Website / Google / Instagram (Show)</option>
                    <option value="Not sure, audit everything">Not sure, audit everything</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="industry">Industry</label>
                  <select
                    id="industry"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  >
                    <option value="Real estate">Real estate</option>
                    <option value="Contractor / restoration">Contractor / restoration</option>
                    <option value="Restaurant">Restaurant</option>
                    <option value="Local shop">Local shop</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="notes">Additional Operational Context (Optional)</label>
                <textarea
                  id="notes"
                  rows={3}
                  placeholder="Tell me about how customers reach you today or where leads slip through..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="button modal-submit-button"
              >
                Text Audit Request to Jaien
              </button>
            </form>
          </div>
        ) : (
          <div className="modal-success">
            <div className="success-icon">&#10003;</div>
            <h3>Audit Request Ready</h3>
            <p>
              Thank you, <strong>{formData.fullName}</strong>. Your SMS draft for <strong>{formData.businessName}</strong> ({formData.industry}) is pre-filled and ready to send.
            </p>
            <p className="success-subtext">
              If your Messages app didn&apos;t open automatically, tap below to launch it with all your details.
            </p>
            <div className="modal-success-actions">
              <a href={buildSmsHref()} className="button modal-submit-button">
                Open Messages App
              </a>
              <button
                type="button"
                className="button lets-talk-button"
                onClick={onClose}
              >
                Back to Overview
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
