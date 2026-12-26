// Mirrors firestore.rules. Kept apart from firebase.ts so the preview build needs no Firebase.
export const AUDIT_VALIDATION = {
  fullNameMin: 1,
  fullNameMax: 100,
  emailMin: 3,
  emailMax: 120,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phoneMin: 7,
  phoneMax: 30,
  businessNameMin: 1,
  businessNameMax: 120,
  notesMax: 1000,
  challenges: [
    'Getting new clients (Find)',
    'Missed calls & follow-ups (Catch)',
    'Website / Google / Instagram (Show)',
    'Not sure, audit everything',
  ] as const,
  industries: [
    'Real estate',
    'Contractor / restoration',
    'Restaurant',
    'Local shop',
    'Other',
  ] as const,
};

export const ZIP_PATTERN = /^\d{5}$/;
