import React from 'react';
import { PHONE_DISPLAY, SMS_LINK, TEL_LINK } from '../config';

// Sticky Text / Call bar, phones only (hidden at 768px and up in CSS).
export const MobileActionBar: React.FC = () => (
  <div className="mobile-action-bar" role="navigation" aria-label="Contact Vaena">
    <a href={SMS_LINK} className="contact-btn-primary">
      Text us
    </a>
    <a href={TEL_LINK} className="contact-btn-outline">
      Call {PHONE_DISPLAY}
    </a>
  </div>
);
