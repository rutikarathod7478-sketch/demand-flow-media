import type { ContactServiceOption, CreateContactEnquiryInput } from '@demandflow/shared';
import { query } from '../../database/pool.js';

export interface ContactEnquiryRow {
  id: string;
  reference_code: string;
  full_name: string;
  company_name: string;
  service_interested_in: ContactServiceOption;
  created_at: Date;
}

export async function insertContactEnquiry(
  referenceCode: string,
  input: CreateContactEnquiryInput,
): Promise<ContactEnquiryRow> {
  const result = await query<ContactEnquiryRow>(
    `INSERT INTO contact_enquiries (
       reference_code,
       full_name,
       business_email,
       company_name,
       phone,
       job_title,
       industry,
       service_interested_in,
       estimated_requirement,
       message
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING
       id,
       reference_code,
       full_name,
       company_name,
       service_interested_in,
       created_at`,
    [
      referenceCode,
      input.fullName,
      input.businessEmail,
      input.companyName,
      input.phone || null,
      input.jobTitle,
      input.industry || null,
      input.serviceInterestedIn,
      input.estimatedRequirement || null,
      input.message,
    ],
  );

  const row = result.rows[0];
  if (!row) {
    throw new Error('Failed to persist contact enquiry.');
  }

  return row;
}
