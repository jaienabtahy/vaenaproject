// Preview builds (vite build --mode preview) never write real leads.
export const IS_PREVIEW = import.meta.env.MODE === 'preview';

export const PHONE_DISPLAY = '(347) 294-7083';
export const PHONE_E164 = '+13472947083';
export const SMS_LINK = `sms:${PHONE_E164}?&body=${encodeURIComponent(
  'Hi Vaena, I found you on vaena.org.'
)}`;
export const TEL_LINK = `tel:${PHONE_E164}`;
