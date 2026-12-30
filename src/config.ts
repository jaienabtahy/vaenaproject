// Preview builds (vite build --mode preview) never write real leads.
export const IS_PREVIEW = import.meta.env.MODE === 'preview';

export const PHONE_DISPLAY = '(347) 294-7083';
export const PHONE_E164 = '+13472947083';
export const SMS_LINK = `sms:${PHONE_E164}?&body=${encodeURIComponent(
  'Hi Vaena, I found you on vaena.org.'
)}`;
export const TEL_LINK = `tel:${PHONE_E164}`;

// The tow company page is its own small page, meant for tow.vaena.org.
// The preview links to it inside the preview. Going live needs the subdomain set up first.
export const TOW_URL = IS_PREVIEW ? './tow.html' : 'https://tow.vaena.org/';
export const MAIN_URL = IS_PREVIEW ? './index.html' : 'https://vaena.org/';
