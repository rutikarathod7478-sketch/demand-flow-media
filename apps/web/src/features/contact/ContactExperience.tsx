'use client';

import {
  CONTACT_COMPANY_SIZES,
  CONTACT_REGIONS,
  CONTACT_SERVICES,
  createContactEnquirySchema,
  type ContactEnquiryReceipt,
  type ContactServiceOption,
  type CreateContactEnquiryInput,
} from '@demandflow/shared';
import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { linkifyEmails } from '@/lib/linkifyEmails';
import { ApiClientError, defaultApiClient } from '@/services/apiClient';
import { CONTACT_FAQ_ITEMS } from './contact.data';
import styles from './ContactExperience.module.css';

const WHO_TO_CONTACT = [
  {
    label: 'Sales enquiries and Signal Audits',
    email: 'sales@demandflowmedia.com',
  },
  {
    label: 'General enquiries and partnerships',
    email: 'info@demandflowmedia.com',
  },
  { label: 'Careers', email: 'hr@demandflowmedia.com' },
  { label: 'Privacy requests', email: 'privacy@demandflowmedia.com' },
  {
    label: 'Data Protection Officer',
    email: 'dpo@demandflowmedia.com',
  },
  { label: 'Legal notices', email: 'legal@demandflowmedia.com' },
] as const;

const NEXT_STEPS = [
  {
    title: 'We read your message.',
    copy: 'The request goes to the right team based on what you selected.',
  },
  {
    title: 'We reply by email.',
    copy: 'You hear from a person.',
  },
  {
    title: 'We agree the next step.',
    copy: 'If it fits, we plan a Signal Audit on a sample of your accounts before you commit to anything.',
  },
] as const;

const FAQ_ITEMS = CONTACT_FAQ_ITEMS;

interface FieldErrors {
  fullName?: string;
  businessEmail?: string;
  companyName?: string;
  jobTitle?: string;
  companySize?: string;
  region?: string;
  serviceInterestedIn?: string;
  message?: string;
  agreedToPrivacy?: string;
}

export function ContactExperience() {
  const [fullName, setFullName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [companySize, setCompanySize] = useState('');
  const [region, setRegion] = useState('');
  const [serviceInterestedIn, setServiceInterestedIn] = useState<string>('');
  const [message, setMessage] = useState('');
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ContactEnquiryReceipt | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(-1);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setReceipt(null);

    const nextErrors: FieldErrors = {};

    if (!companySize) {
      nextErrors.companySize = 'Please select your company size.';
    }
    if (!region) {
      nextErrors.region = 'Please select your region.';
    }
    if (!agreedToPrivacy) {
      nextErrors.agreedToPrivacy = 'Please agree to the Privacy Policy to submit.';
    }

    const contextParts = [
      companySize ? `Company size: ${companySize}` : '',
      region ? `Region: ${region}` : '',
    ].filter(Boolean);

    const parsed = createContactEnquirySchema.safeParse({
      fullName,
      businessEmail,
      companyName,
      jobTitle,
      companySize,
      region,
      industry: region || 'Global B2B',
      serviceInterestedIn,
      estimatedRequirement: contextParts.join(' | ').slice(0, 500),
      message,
    });

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          if (key === 'serviceInterestedIn') {
            nextErrors[key] = 'Please select what you need help with.';
          } else if (key === 'message') {
            nextErrors[key] =
              'Please share at least 10 characters about what has not worked so far.';
          } else {
            nextErrors[key] = issue.message;
          }
        }
      }
    }

    if (Object.keys(nextErrors).length > 0 || !parsed.success) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const created = await defaultApiClient.post<
        ContactEnquiryReceipt,
        CreateContactEnquiryInput
      >('/contact/enquiries', parsed.data, { timeoutMs: 15_000 });

      if (process.env.NODE_ENV !== 'test') {
        void fetch('/api/cms/inbound-leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            kind: 'lead',
            data: {
              ...parsed.data,
              referenceCode: created.referenceCode,
              submittedAt: created.submittedAt,
            },
          }),
        }).catch(() => {});
      }

      setReceipt(created);
      setFullName('');
      setBusinessEmail('');
      setCompanyName('');
      setJobTitle('');
      setCompanySize('');
      setRegion('');
      setServiceInterestedIn('');
      setMessage('');
      setAgreedToPrivacy(false);
    } catch (err) {
      if (err instanceof ApiClientError) {
        setSubmitError(
          err.message ||
            'Your enquiry could not be submitted. Please check your entries and try again.',
        );
      } else {
        setSubmitError(
          'Unable to reach the DemandFlow enquiry service. Your message was not submitted — please verify backend availability and try again.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section
        id="contact-form"
        className={styles.contactSection}
        aria-labelledby="contact-page-heading"
        data-testid="contact-split-section"
      >
        <div className={styles.heroBgWrap} aria-hidden="true">
          <Image
            src="/images/contact/contact-hero-bg-v2.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className={styles.heroBgImg}
          />
          <div className={styles.heroBgOverlay} />
        </div>

        <div className={styles.inner}>
          {/* Left Column: Headline + CTAs + Bespoke 3D Visual */}
          <div className={styles.leftColumn}>
            <div className={styles.headingBlock}>
              <p className={styles.eyebrow}>Contact Us</p>
              <h1 id="contact-page-heading" className={styles.heading}>
                Tell us who you sell to and{' '}
                <span className={styles.headingAccent}>where pipeline is stuck</span>
              </h1>
              <p className={styles.lead}>
                Share a few details and the right person will reply. If you want
                to see what signal-qualified pipeline looks like, ask for a{' '}
                <strong className={styles.leadStrong}>Signal Audit</strong>.
              </p>

              <div className={styles.heroCtas}>
                <a href="#contact-form-card" className={styles.heroPrimaryCta}>
                  Request a Signal Audit
                </a>
                <a
                  href="mailto:sales@demandflowmedia.com"
                  className={styles.heroSecondaryCta}
                >
                  Talk to Our Sales Team
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated Frosted Form Card */}
          <div className={styles.formCard} id="contact-form-card">
            <form
              onSubmit={handleSubmit}
              noValidate
              className={styles.formGrid}
              data-testid="contact-enquiry-form"
            >
              <div className={styles.twoColRow}>
                <div className={styles.fieldGroup}>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    required
                    aria-label="Full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={styles.input}
                    placeholder="Full name *"
                    data-testid="contact-input-fullName"
                  />
                  {fieldErrors.fullName ? (
                    <p className={styles.fieldError}>{fieldErrors.fullName}</p>
                  ) : null}
                </div>

                <div className={styles.fieldGroup}>
                  <input
                    id="contact-business-email"
                    name="businessEmail"
                    type="email"
                    required
                    aria-label="Work email"
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    className={styles.input}
                    placeholder="Work email *"
                    data-testid="contact-input-email"
                  />
                  {fieldErrors.businessEmail ? (
                    <p className={styles.fieldError} data-testid="contact-error-email">
                      {fieldErrors.businessEmail}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className={styles.twoColRow}>
                <div className={styles.fieldGroup}>
                  <input
                    id="contact-company"
                    name="companyName"
                    type="text"
                    required
                    aria-label="Company"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className={styles.input}
                    placeholder="Company *"
                    data-testid="contact-input-company"
                  />
                  {fieldErrors.companyName ? (
                    <p className={styles.fieldError}>{fieldErrors.companyName}</p>
                  ) : null}
                </div>

                <div className={styles.fieldGroup}>
                  <input
                    id="contact-job-title"
                    name="jobTitle"
                    type="text"
                    required
                    aria-label="Job title"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className={styles.input}
                    placeholder="Job title *"
                    data-testid="contact-input-jobTitle"
                  />
                  {fieldErrors.jobTitle ? (
                    <p className={styles.fieldError}>{fieldErrors.jobTitle}</p>
                  ) : null}
                </div>
              </div>

              <div className={styles.twoColRow}>
                <div className={styles.fieldGroup}>
                  <select
                    id="contact-company-size"
                    name="companySize"
                    required
                    aria-label="Company size"
                    value={companySize}
                    onChange={(e) => setCompanySize(e.target.value)}
                    className={`${styles.select} ${
                      !companySize ? styles.selectPlaceholder : ''
                    }`}
                    data-testid="contact-input-companySize"
                  >
                    <option value="">Company size *</option>
                    {CONTACT_COMPANY_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.companySize ? (
                    <p className={styles.fieldError} data-testid="contact-error-companySize">
                      {fieldErrors.companySize}
                    </p>
                  ) : null}
                </div>

                <div className={styles.fieldGroup}>
                  <select
                    id="contact-region"
                    name="region"
                    required
                    aria-label="Region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className={`${styles.select} ${
                      !region ? styles.selectPlaceholder : ''
                    }`}
                    data-testid="contact-input-region"
                  >
                    <option value="">Region *</option>
                    {CONTACT_REGIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.region ? (
                    <p className={styles.fieldError} data-testid="contact-error-region">
                      {fieldErrors.region}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <select
                  id="contact-service"
                  name="serviceInterestedIn"
                  required
                  aria-label="What do you need help with?"
                  value={serviceInterestedIn}
                  onChange={(e) =>
                    setServiceInterestedIn(e.target.value as ContactServiceOption)
                  }
                  className={`${styles.select} ${
                    !serviceInterestedIn ? styles.selectPlaceholder : ''
                  }`}
                  data-testid="contact-input-service"
                >
                  <option value="">What do you need help with? *</option>
                  {CONTACT_SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {fieldErrors.serviceInterestedIn ? (
                  <p className={styles.fieldError}>{fieldErrors.serviceInterestedIn}</p>
                ) : null}
              </div>

              <div className={styles.fieldGroup}>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  aria-label="What has not worked so far?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={styles.textarea}
                  placeholder="What has not worked so far?"
                  data-testid="contact-input-message"
                />
                {fieldErrors.message ? (
                  <p className={styles.fieldError} data-testid="contact-error-message">
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    id="contact-privacy"
                    type="checkbox"
                    checked={agreedToPrivacy}
                    onChange={(e) => setAgreedToPrivacy(e.target.checked)}
                    className={styles.checkbox}
                    data-testid="contact-input-privacy"
                  />
                  <span>
                    By submitting this form you agree that DemandFlow Media may
                    contact you about your request. See our{' '}
                    <Link href="/privacy-policy" className={styles.privacyLink}>
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {fieldErrors.agreedToPrivacy ? (
                  <p className={styles.fieldError} data-testid="contact-error-privacy">
                    {fieldErrors.agreedToPrivacy}
                  </p>
                ) : null}
              </div>

              {submitError ? (
                <div
                  className={styles.errorBanner}
                  role="alert"
                  data-testid="contact-submit-error"
                >
                  {submitError}
                </div>
              ) : null}

              {receipt ? (
                <div
                  className={styles.successBanner}
                  role="status"
                  data-testid="contact-submit-success"
                >
                  <strong>Thanks. We have your details.</strong>
                  <span>
                    The right team will reply by email.
                    {receipt.referenceCode ? (
                      <>
                        {' '}
                        Reference ID: <code>{receipt.referenceCode}</code>
                      </>
                    ) : null}
                  </span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.submitBtn}
                data-testid="contact-submit-button"
              >
                {isSubmitting ? 'Sending...' : 'Request a Signal Audit'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Who to Contact + Office Visual Showcase */}
      <section
        className={styles.directorySection}
        aria-labelledby="contact-directory-heading"
        data-testid="contact-directory-section"
      >
        <HomeIqaSectionBackdrop
          variant="waveC"
          flipX
          testId="contact-iqa-backdrop-directory"
        />
        <div className={styles.innerWide}>
          <div className={styles.directoryGrid}>
            <div className={styles.officeShowcaseCol}>
              <div className={styles.officePhotoFrame}>
                <Image
                  src="/images/contact/contact-team-office.jpg"
                  alt="DemandFlow Media strategy workspace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className={styles.officePhotoImg}
                />
              </div>
              <div className={styles.officeCard} data-testid="office-address">
                <p className={styles.officeTitle}>Our US office</p>
                <address className={styles.officeAddress}>
                  United States office: [Street address, suite, city, state and
                  ZIP code to be confirmed]
                  <br />
                  Phone: [to be confirmed]
                  <br />
                  Business hours: 24*7
                </address>
              </div>
            </div>

            <div className={styles.directCardWide} data-testid="contact-direct-card">
              <p className={styles.eyebrow}>Direct Directory</p>
              <h2 id="contact-directory-heading" className={styles.directoryHeading}>
                Who to contact
              </h2>
              <p className={styles.directoryLead}>
                Click any email below to reach the right team directly in your email
                app.
              </p>
              <ul className={styles.contactTilesGrid}>
                {WHO_TO_CONTACT.map((item) => (
                  <li key={item.email} className={styles.contactTile}>
                    <span className={styles.contactTileIcon} aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <div className={styles.contactTileBody}>
                      <span className={styles.contactListLabel}>{item.label}</span>
                      <a
                        href={`mailto:${item.email}`}
                        className={styles.directLinkProminent}
                        title={`Send email to ${item.email}`}
                      >
                        {item.email}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section
        className={styles.nextSection}
        aria-labelledby="contact-next-heading"
        data-testid="contact-next-section"
      >
        <HomeIqaSectionBackdrop
          variant="waveB"
          testId="contact-iqa-backdrop-next"
        />
        <div className={styles.innerWide}>
          <p className={styles.eyebrow}>What happens next</p>
          <h2 id="contact-next-heading" className={styles.sectionTitle}>
            What happens next
          </h2>
          <div className={styles.stepsGrid}>
            {NEXT_STEPS.map((step, idx) => (
              <div key={step.title} className={styles.stepCard}>
                <span className={styles.stepNumber}>0{idx + 1}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepCopy}>{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        className={styles.nextSection}
        aria-labelledby="contact-faq-heading"
        data-testid="contact-faq-section"
      >
        <HomeIqaSectionBackdrop
          variant="waveA"
          testId="contact-iqa-backdrop-faq"
        />
        <div className={styles.faqGrid}>
          <div className={styles.faqIntroCol}>
            <p className={styles.eyebrow}>FAQ</p>
            <h2 id="contact-faq-heading" className={styles.sectionTitle}>
              Frequently asked questions
            </h2>
            <p className={styles.faqLead}>
              Quick answers about Signal Audits, who replies to your message, and how to
              reach our privacy team.
            </p>
            <a href="mailto:sales@demandflowmedia.com" className={styles.faqContactCta}>
              <span>Talk to Our Sales Team</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12H19M13 6L19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
          <div className={styles.faqList}>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    className={styles.faqTrigger}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  >
                    <span className={styles.faqQuestion}>{item.question}</span>
                    <span className={styles.faqPlus} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 5V19M5 12H19"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  {isOpen ? (
                    <div className={styles.faqPanel}>
                      <p className={styles.faqAnswer}>{linkifyEmails(item.answer)}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
