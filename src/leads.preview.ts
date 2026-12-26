import { AuditFormData, ZipTrialData } from './types';

// Preview stand-in for leads.ts: nothing is sent or saved anywhere.
export class LeadError extends Error {}

const wait = () => new Promise((r) => setTimeout(r, 700));

export async function submitAuditRequest(_data: AuditFormData): Promise<void> {
  await wait();
}

export async function submitZipTrial(_data: ZipTrialData): Promise<void> {
  await wait();
}
