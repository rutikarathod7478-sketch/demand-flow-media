import { randomBytes } from 'node:crypto';
import type {
  ContactEnquiryReceipt,
  CreateContactEnquiryInput,
} from '@demandflow/shared';
import { insertContactEnquiry } from './contact.repository.js';

function generateEnquiryReference(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = randomBytes(3).toString('hex').toUpperCase();
  return `DF-ENQ-${datePart}-${randomPart}`;
}

export async function submitContactEnquiry(
  input: CreateContactEnquiryInput,
): Promise<ContactEnquiryReceipt> {
  const referenceCode = generateEnquiryReference();
  const row = await insertContactEnquiry(referenceCode, input);

  return {
    id: row.id,
    referenceCode: row.reference_code,
    fullName: row.full_name,
    companyName: row.company_name,
    serviceInterestedIn: row.service_interested_in,
    submittedAt: row.created_at.toISOString(),
  };
}
