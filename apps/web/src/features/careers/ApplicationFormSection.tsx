'use client';

import {
  CAREER_RESUME_ALLOWED_EXTENSIONS,
  CAREER_RESUME_ALLOWED_MIME_TYPES,
  CAREER_RESUME_MAX_BYTES,
  createCareerApplicationSchema,
  type CareerApplicationReceipt,
  type CareerResumeInput,
  type CreateCareerApplicationInput,
} from '@demandflow/shared';
import Link from 'next/link';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ApiClientError, defaultApiClient } from '@/services/apiClient';
import { CAREER_DEPARTMENTS, SAMPLE_JOB_OPENINGS } from './careers.data';
import styles from './ApplicationFormSection.module.css';

export interface ApplicationFormSectionProps {
  selectedPosition: string;
  selectedDepartment: string;
  embedded?: boolean;
  onClose?: () => void;
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  position?: string;
  department?: string;
  totalExperience?: string;
  currentLocation?: string;
  linkedinUrl?: string;
  message?: string;
  resume?: string;
  privacyConsent?: string;
}

function resolveAllowedMimeType(file: File): CareerResumeInput['mimeType'] | null {
  const allowedSet = new Set<string>(CAREER_RESUME_ALLOWED_MIME_TYPES);
  if (allowedSet.has(file.type)) {
    return file.type as CareerResumeInput['mimeType'];
  }
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.pdf')) return 'application/pdf';
  if (lower.endsWith('.doc')) return 'application/msword';
  if (lower.endsWith('.docx')) {
    return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  }
  return null;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error('Unable to read selected resume file.'));
        return;
      }
      const commaIndex = reader.result.indexOf(',');
      const base64 =
        commaIndex >= 0 ? reader.result.slice(commaIndex + 1) : reader.result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Failed to read selected resume file.'));
    reader.readAsDataURL(file);
  });
}

export function ApplicationFormSection({
  selectedPosition,
  selectedDepartment,
  embedded = false,
  onClose,
}: ApplicationFormSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [position, setPosition] = useState(selectedPosition);
  const [department, setDepartment] = useState(selectedDepartment);
  const [totalExperience, setTotalExperience] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [message, setMessage] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [resumePayload, setResumePayload] = useState<CareerResumeInput | null>(null);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<CareerApplicationReceipt | null>(null);

  useEffect(() => {
    if (selectedPosition) setPosition(selectedPosition);
  }, [selectedPosition]);

  useEffect(() => {
    if (selectedDepartment) setDepartment(selectedDepartment);
  }, [selectedDepartment]);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setSubmitError(null);

    if (!file) {
      setResumePayload(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = CAREER_RESUME_ALLOWED_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext),
    );
    const resolvedMime = resolveAllowedMimeType(file);

    if (!hasAllowedExt || !resolvedMime) {
      setResumePayload(null);
      setFieldErrors((prev) => ({
        ...prev,
        resume: 'Unsupported file format. Upload a .pdf, .doc, or .docx file.',
      }));
      return;
    }

    if (file.size <= 0 || file.size > CAREER_RESUME_MAX_BYTES) {
      setResumePayload(null);
      setFieldErrors((prev) => ({
        ...prev,
        resume: 'Resume file must be greater than 0 bytes and at most 2 MB.',
      }));
      return;
    }

    try {
      const contentBase64 = await readFileAsBase64(file);
      setResumePayload({
        fileName: file.name,
        mimeType: resolvedMime,
        sizeBytes: file.size,
        contentBase64,
      });
      setFieldErrors((prev) => ({ ...prev, resume: undefined }));
    } catch (err) {
      setResumePayload(null);
      setFieldErrors((prev) => ({
        ...prev,
        resume:
          err instanceof Error ? err.message : 'Unable to process selected resume file.',
      }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setReceipt(null);

    const nextErrors: FieldErrors = {};

    if (!resumePayload) {
      nextErrors.resume =
        'Please upload your resume in PDF, DOC, or DOCX format (max 2 MB).';
    }

    const candidateInput = {
      fullName,
      email,
      phone,
      position,
      department,
      totalExperience,
      currentLocation,
      linkedinUrl: linkedinUrl.trim(),
      message,
      privacyConsent,
      resume: resumePayload,
    };

    const parsed = createCareerApplicationSchema.safeParse(candidateInput);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const created = await defaultApiClient.post<
        CareerApplicationReceipt,
        CreateCareerApplicationInput
      >('/careers/applications', parsed.data, { timeoutMs: 20_000 });

<<<<<<< HEAD
      if (process.env.NODE_ENV !== 'test') {
        void fetch('/api/cms/inbound-leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            kind: 'careerApplication',
            data: {
              ...parsed.data,
              resumeFileName: resumePayload?.fileName || 'resume.pdf',
              referenceCode: created.referenceCode,
              submittedAt: created.submittedAt,
            },
          }),
        }).catch(() => {});
      }

=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
      setReceipt(created);
      setFullName('');
      setEmail('');
      setPhone('');
      setTotalExperience('');
      setCurrentLocation('');
      setLinkedinUrl('');
      setMessage('');
      setPrivacyConsent(false);
      setResumePayload(null);
    } catch (err) {
      if (err instanceof ApiClientError) {
        setSubmitError(
          err.message ||
            'Application could not be submitted. Please check your entries and try again.',
        );
      } else {
        setSubmitError(
          'Unable to reach the DemandFlow application service. Your application was not submitted — please verify backend availability and try again.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const formContent = (
    <div className={styles.inner}>
      <div className={styles.formShell}>
        <div className={styles.header}>
          <div className={styles.headerTopRow}>
            <p className={styles.kicker}>Application Form</p>
            {onClose ? (
              <button
                type="button"
                onClick={onClose}
                className={styles.closeDrawerButton}
                data-testid="app-close-button"
              >
                Close Form
              </button>
            ) : null}
          </div>
          <h2 id="application-form-heading" className={styles.heading}>
            Submit Your Candidate Application
          </h2>
          <p className={styles.subtitle}>
            Complete the fields below and attach your resume. Applications are verified
            and persisted directly via our backend recruitment API.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className={styles.formGrid}
          data-testid="careers-application-form"
        >
          <div className={styles.fieldGroup}>
            <label htmlFor="app-full-name" className={styles.label}>
              Full Name <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="app-full-name"
              name="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={styles.input}
              placeholder="Enter your full name"
              data-testid="app-input-fullName"
            />
            {fieldErrors.fullName ? (
              <p className={styles.fieldError}>{fieldErrors.fullName}</p>
            ) : null}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="app-email" className={styles.label}>
              Email Address <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="app-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              placeholder="name@company.com"
              data-testid="app-input-email"
            />
            {fieldErrors.email ? (
              <p className={styles.fieldError}>{fieldErrors.email}</p>
            ) : null}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="app-phone" className={styles.label}>
              Phone Number <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="app-phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={styles.input}
              placeholder="+91 98765 43210"
              data-testid="app-input-phone"
            />
            {fieldErrors.phone ? (
              <p className={styles.fieldError}>{fieldErrors.phone}</p>
            ) : null}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="app-position" className={styles.label}>
              Position Applying For <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="app-position"
              name="position"
              type="text"
              required
              list="career-position-options"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className={styles.input}
              placeholder="Select or enter target role"
              data-testid="app-input-position"
            />
            <datalist id="career-position-options">
              {SAMPLE_JOB_OPENINGS.map((job) => (
                <option key={job.id} value={job.title} />
              ))}
            </datalist>
            {fieldErrors.position ? (
              <p className={styles.fieldError}>{fieldErrors.position}</p>
            ) : null}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="app-department" className={styles.label}>
              Department <span className={styles.requiredMark}>*</span>
            </label>
            <select
              id="app-department"
              name="department"
              required
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className={styles.select}
              data-testid="app-input-department"
            >
              <option value="">Select department</option>
              {CAREER_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {fieldErrors.department ? (
              <p className={styles.fieldError}>{fieldErrors.department}</p>
            ) : null}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="app-experience" className={styles.label}>
              Total Experience <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="app-experience"
              name="totalExperience"
              type="text"
              required
              value={totalExperience}
              onChange={(e) => setTotalExperience(e.target.value)}
              className={styles.input}
              placeholder="e.g. 3.5 years"
              data-testid="app-input-experience"
            />
            {fieldErrors.totalExperience ? (
              <p className={styles.fieldError}>{fieldErrors.totalExperience}</p>
            ) : null}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="app-location" className={styles.label}>
              Current Location <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="app-location"
              name="currentLocation"
              type="text"
              required
              value={currentLocation}
              onChange={(e) => setCurrentLocation(e.target.value)}
              className={styles.input}
              placeholder="City / Country"
              data-testid="app-input-location"
            />
            {fieldErrors.currentLocation ? (
              <p className={styles.fieldError}>{fieldErrors.currentLocation}</p>
            ) : null}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="app-linkedin" className={styles.label}>
              LinkedIn Profile (optional)
            </label>
            <input
              id="app-linkedin"
              name="linkedinUrl"
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className={styles.input}
              placeholder="https://www.linkedin.com/in/your-profile"
              data-testid="app-input-linkedin"
            />
            {fieldErrors.linkedinUrl ? (
              <p className={styles.fieldError}>{fieldErrors.linkedinUrl}</p>
            ) : null}
          </div>

          <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
            <label htmlFor="app-resume" className={styles.label}>
              Resume Upload <span className={styles.requiredMark}>*</span>
            </label>
            <div className={styles.fileInputBox}>
              <input
                id="app-resume"
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileChange}
                className={styles.fileInput}
                data-testid="app-input-resume"
              />
              <p className={styles.helperText}>
                Accepted formats: PDF, DOC, DOCX only. Maximum file size: 2 MB.
              </p>
              {resumePayload ? (
                <span className={styles.selectedFileBadge}>
                  Ready: {resumePayload.fileName} (
                  {Math.max(1, Math.round(resumePayload.sizeBytes / 1024))} KB)
                </span>
              ) : null}
            </div>
            {fieldErrors.resume ? (
              <p className={styles.fieldError} data-testid="app-error-resume">
                {fieldErrors.resume}
              </p>
            ) : null}
          </div>

          <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
            <label htmlFor="app-message" className={styles.label}>
              Additional Message <span className={styles.requiredMark}>*</span>
            </label>
            <textarea
              id="app-message"
              name="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={styles.textarea}
              placeholder="Share relevant experience, availability, or key achievements..."
              data-testid="app-input-message"
            />
            {fieldErrors.message ? (
              <p className={styles.fieldError}>{fieldErrors.message}</p>
            ) : null}
          </div>

          <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
            <label className={styles.consentLabel}>
              <input
                type="checkbox"
                checked={privacyConsent}
                onChange={(e) => setPrivacyConsent(e.target.checked)}
                className={styles.consentCheckbox}
                data-testid="app-input-consent"
              />
              <span>
                I consent to DemandFlow Media processing my application details and resume
                for recruitment evaluation in accordance with the{' '}
                <Link href="/privacy-policy">Privacy Policy</Link>.
              </span>
            </label>
            {fieldErrors.privacyConsent ? (
              <p className={styles.fieldError}>{fieldErrors.privacyConsent}</p>
            ) : null}
          </div>

          {submitError ? (
            <div
              role="alert"
              className={`${styles.statusBannerError} ${styles.fullWidth}`}
              data-testid="app-submit-error"
            >
              {submitError}
            </div>
          ) : null}

          {receipt ? (
            <div
              role="status"
              className={`${styles.statusBannerSuccess} ${styles.fullWidth}`}
              data-testid="app-submit-success"
            >
              <strong>Application Submitted Successfully</strong>
              <span>
                Reference ID: <code>{receipt.referenceCode}</code> &middot; Role:{' '}
                {receipt.position} ({receipt.department})
              </span>
            </div>
          ) : null}

          <div className={`${styles.submitRow} ${styles.fullWidth}`}>
            <span className={styles.helperText}>
              Fields marked with * are required before submission.
            </span>
            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitButton}
              data-testid="app-submit-button"
            >
              {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div
        id="application-form"
        className={styles.embeddedWrap}
        aria-labelledby="application-form-heading"
        data-testid="application-form-section"
      >
        {formContent}
      </div>
    );
  }

  return (
    <section
      id="application-form"
      className={styles.formSection}
      aria-labelledby="application-form-heading"
      data-testid="application-form-section"
    >
      {formContent}
    </section>
  );
}
