import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';
import { AuditFormData, ZipTrialData } from './types';

// Every submit resolves or throws a LeadError with a friendly message.
// Callers show the message inline, so a failed request never takes down the page.
export class LeadError extends Error {}

const FALLBACK =
  'Text (646) 404-8118 or email info@vaena.org and we will get right back to you.';

function toLeadError(error: unknown): LeadError {
  const msg = error instanceof Error ? error.message : String(error);
  console.error('Lead submit failed:', msg);
  if (/offline|unavailable|network/i.test(msg)) {
    return new LeadError(`You seem to be offline. Try again, or ${FALLBACK.charAt(0).toLowerCase()}${FALLBACK.slice(1)}`);
  }
  return new LeadError(`That didn't go through. ${FALLBACK}`);
}

export async function submitAuditRequest(data: AuditFormData): Promise<void> {
  try {
    await addDoc(collection(db, 'auditRequests'), {
      ...data,
      status: 'new',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    throw toLeadError(error);
  }
}

export async function submitZipTrial(data: ZipTrialData): Promise<void> {
  try {
    await addDoc(collection(db, 'zipFeedTrials'), {
      ...data,
      status: 'new',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    throw toLeadError(error);
  }
}
