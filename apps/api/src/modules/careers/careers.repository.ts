import type { CreateCareerApplicationInput } from '@demandflow/shared';
import { query } from '../../database/pool.js';

export interface CareerApplicationRow {
  id: string;
  reference_code: string;
  full_name: string;
  position: string;
  department: string;
  resume_file_name: string;
  created_at: Date;
}

export async function insertCareerApplication(
  referenceCode: string,
  input: CreateCareerApplicationInput,
): Promise<CareerApplicationRow> {
  const result = await query<CareerApplicationRow>(
    `INSERT INTO career_applications (
       reference_code,
       full_name,
       email,
       phone,
       position,
       department,
       total_experience,
       current_location,
       linkedin_url,
       message,
       privacy_consent,
       resume_file_name,
       resume_mime_type,
       resume_size_bytes,
       resume_data
     )
     VALUES (
       $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, decode($15, 'base64')
     )
     RETURNING
       id,
       reference_code,
       full_name,
       position,
       department,
       resume_file_name,
       created_at`,
    [
      referenceCode,
      input.fullName,
      input.email,
      input.phone,
      input.position,
      input.department,
      input.totalExperience,
      input.currentLocation,
      input.linkedinUrl || null,
      input.message,
      input.privacyConsent,
      input.resume.fileName,
      input.resume.mimeType,
      input.resume.sizeBytes,
      input.resume.contentBase64,
    ],
  );

  const row = result.rows[0];
  if (!row) {
    throw new Error('Failed to persist career application record.');
  }

  return row;
}
