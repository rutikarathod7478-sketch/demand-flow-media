import { randomBytes } from 'node:crypto';
import type {
  CareerApplicationReceipt,
  CreateCareerApplicationInput,
} from '@demandflow/shared';
import { insertCareerApplication } from './careers.repository.js';

function generateReferenceCode(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = randomBytes(3).toString('hex').toUpperCase();
  return `DF-APP-${datePart}-${randomPart}`;
}

export async function submitCareerApplication(
  input: CreateCareerApplicationInput,
): Promise<CareerApplicationReceipt> {
  const referenceCode = generateReferenceCode();
  const row = await insertCareerApplication(referenceCode, input);

  return {
    id: row.id,
    referenceCode: row.reference_code,
    fullName: row.full_name,
    position: row.position,
    department: row.department,
    resumeFileName: row.resume_file_name,
    submittedAt: row.created_at.toISOString(),
  };
}
