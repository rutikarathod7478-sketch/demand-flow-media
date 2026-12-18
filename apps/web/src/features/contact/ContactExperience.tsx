'use client';

import {
  CONTACT_SERVICES,
  createContactEnquirySchema,
  type ContactEnquiryReceipt,
  type ContactServiceOption,
  type CreateContactEnquiryInput,
} from '@demandflow/shared';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { ApiClientError, defaultApiClient } from '@/services/apiClient';
import styles from './ContactExperience.module.css';

const COUNTRY_OPTIONS = [
  'United States',
  'United Kingdom',
  'India',
  'Canada',
  'Germany',
  'Singapore',
  'Australia',
  'United Arab Emirates',
  'Other',
] as const;

const MONTHLY_BUDGET_OPTIONS = [
  'Under $5,000 / month',
  '$5,000 – $15,000 / month',
  '$15,000 – $35,000 / month',
  '$35,000+ / month',
] as const;

interface FieldErrors {
  fullName?: string;
  businessEmail?: string;
  phone?: string;
  companyName?: string;
  country?: string;
  serviceInterestedIn?: string;
  monthlyBudget?: string;
  message?: string;
  agreedToPrivacy?: string;
}

export function ContactExperience() {
  const [fullName, setFullName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [country, setCountry] = useState('');
  const [serviceInterestedIn, setServiceInterestedIn] = useState<string>('');
  const [monthlyBudget, setMonthlyBudget] = useState('');
  const [message, setMessage] = useState('');
  const [referralSource, setReferralSource] = useState('');
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ContactEnquiryReceipt | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setReceipt(null);

    const nextErrors: FieldErrors = {};

    if (!country.trim()) {
      nextErrors.country = 'Please select your country or region.';
    }
    if (!monthlyBudget.trim()) {
      nextErrors.monthlyBudget = 'Please select an estimated monthly budget.';
    }
    if (!agreedToPrivacy) {
      nextErrors.agreedToPrivacy = 'Please accept the Privacy Policy to submit.';
    }

    const mappedBudgetNote = referralSource.trim()
      ? `Budget: ${monthlyBudget} | Heard via: ${referralSource.trim()}`
      : `Budget: ${monthlyBudget}`;

    const parsed = createContactEnquirySchema.safeParse({
      fullName,
      businessEmail,
      companyName,
      phone,
      jobTitle: country.trim() ? `Region: ${country.trim()}` : 'B2B Enquiry',
      industry: country.trim() || 'Global B2B',
      serviceInterestedIn,
      estimatedRequirement: mappedBudgetNote.slice(0, 500),
      message,
    });

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          if (key === 'serviceInterestedIn') {
            nextErrors[key] = 'Please select what you need.';
          } else if (key === 'message') {
            nextErrors[key] =
              'Please share at least 10 characters about who you want to reach.';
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

<<<<<<< HEAD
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

=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
      setReceipt(created);
      setFullName('');
      setBusinessEmail('');
      setPhone('');
      setCompanyName('');
      setCountry('');
      setServiceInterestedIn('');
      setMonthlyBudget('');
      setMessage('');
      setReferralSource('');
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
    <section
      id="contact-form"
      className={styles.contactSection}
      aria-labelledby="contact-page-heading"
      data-testid="contact-split-section"
    >
<<<<<<< HEAD
      <HomeIqaSectionBackdrop
        variant="waveA"
        priority
        testId="contact-iqa-backdrop-hero"
      />
=======
      <HomeIqaSectionBackdrop variant="waveA" priority testId="contact-iqa-backdrop-hero" />
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78

      <div className={styles.inner}>
        {/* Left Column: Headline + Direct Email Card + World Map Pin */}
        <div className={styles.leftColumn}>
          <div className={styles.headingBlock}>
            <p className={styles.eyebrow}>Contact Us</p>
            <h1 id="contact-page-heading" className={styles.heading}>
              Do More With <span className={styles.headingAccent}>Less</span>
            </h1>
            <p className={styles.lead}>
              It&apos;s time to take back control of your pipeline with the{' '}
              <strong className={styles.leadStrong}>right strategy</strong> this time.
            </p>
          </div>

          <div className={styles.directCard} data-testid="contact-direct-card">
            <div className={styles.directRow}>
              <p className={styles.directPrompt}>Need help or have other queries?</p>
<<<<<<< HEAD
              <a href="mailto:sales@demandflowmedia.com" className={styles.directLink}>
=======
              <a
                href="mailto:sales@demandflowmedia.com"
                className={styles.directLink}
              >
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                sales@demandflowmedia.com
              </a>
            </div>
            <div className={styles.directRow}>
              <p className={styles.directPrompt}>
                Direct Signal Audit &amp; strategy desk?
              </p>
<<<<<<< HEAD
              <a href="mailto:hello@demandflowmedia.com" className={styles.directLink}>
=======
              <a
                href="mailto:hello@demandflowmedia.com"
                className={styles.directLink}
              >
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                hello@demandflowmedia.com
              </a>
            </div>
          </div>

          <div
            className={styles.mapContainer}
            aria-label="Global presence map showing DemandFlow Media delivery hub"
            data-testid="office-map-pin"
          >
            <svg
              viewBox="0 0 600 280"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.worldMapSvg}
              role="img"
              aria-label="World map with DemandFlow Media pin marker"
            >
              {/* North America */}
              <path
                d="M44 68 L96 44 L156 40 L188 54 L174 82 L144 92 L128 118 L108 128 L92 112 L64 96 Z"
                className={styles.continentShape}
              />
              {/* Greenland */}
              <path
                d="M192 20 L238 16 L246 44 L210 52 L190 40 Z"
                className={styles.continentShape}
              />
              {/* South America */}
              <path
                d="M126 134 L164 140 L188 164 L180 202 L156 242 L142 258 L132 234 L124 190 L116 154 Z"
                className={styles.continentShape}
              />
              {/* UK & Scandinavia */}
              <path
                d="M250 58 L260 56 L262 72 L248 72 Z M292 28 L328 24 L338 46 L298 48 Z"
                className={styles.continentShape}
              />
              {/* Europe */}
              <path
                d="M262 60 L308 46 L340 52 L344 76 L316 88 L292 86 L268 90 L258 74 Z"
                className={styles.continentShape}
              />
              {/* Africa */}
              <path
                d="M256 98 L314 96 L346 116 L358 148 L342 186 L322 218 L296 222 L282 186 L272 154 L248 136 Z"
                className={styles.continentShape}
              />
              {/* Eurasia & Indian Subcontinent */}
              <path
                d="M340 54 L418 42 L492 48 L530 70 L512 100 L480 124 L444 136 L418 156 L404 182 L390 152 L372 136 L348 122 L338 92 Z"
                className={styles.continentShape}
              />
              {/* Southeast Asia & Japan */}
              <path
                d="M452 146 L480 148 L488 164 L460 162 Z M526 80 L538 76 L540 100 L524 100 Z"
                className={styles.continentShape}
              />
              {/* Australia & New Zealand */}
              <path
                d="M476 186 L532 184 L546 208 L532 232 L484 228 L472 206 Z M558 220 L568 216 L564 238 L552 240 Z"
                className={styles.continentShape}
              />

              {/* Pin stem from India up to "We are here" badge */}
              <line
                x1="404"
                y1="162"
                x2="404"
                y2="52"
                stroke="#0b63ce"
                strokeWidth="1.6"
              />
              <circle cx="404" cy="162" r="7" fill="rgba(11, 99, 206, 0.18)" />
              <circle cx="404" cy="162" r="3.2" fill="#0b63ce" />

              <rect
                x="356"
                y="24"
                width="96"
                height="28"
                rx="14"
                fill="rgba(255, 255, 255, 0.92)"
                stroke="rgba(147, 197, 253, 0.85)"
                strokeWidth="1"
              />
              <text
                x="404"
                y="42"
                textAnchor="middle"
                fill="#061c4f"
                fontSize="11.5"
                fontWeight="600"
              >
                We are here
              </text>
            </svg>
          </div>
        </div>

        {/* Right Column: Elevated Frosted Form Card */}
        <div className={styles.formCard}>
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
                  aria-label="Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={styles.input}
                  placeholder="Name *"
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
                  aria-label="Business Email"
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  className={styles.input}
                  placeholder="Business Email *"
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
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  aria-label="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={styles.input}
                  placeholder="Phone Number *"
                  data-testid="contact-input-phone"
                />
                {fieldErrors.phone ? (
                  <p className={styles.fieldError} data-testid="contact-error-phone">
                    {fieldErrors.phone}
                  </p>
                ) : null}
              </div>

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
            </div>

            <div className={styles.twoColRow}>
              <div className={styles.fieldGroup}>
                <select
                  id="contact-country"
                  name="country"
                  required
                  aria-label="Country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className={`${styles.select} ${!country ? styles.selectPlaceholder : ''}`}
                  data-testid="contact-input-country"
                >
                  <option value="">Country *</option>
                  {COUNTRY_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {fieldErrors.country ? (
                  <p className={styles.fieldError} data-testid="contact-error-country">
                    {fieldErrors.country}
                  </p>
                ) : null}
              </div>

              <div className={styles.fieldGroup}>
                <select
                  id="contact-service"
                  name="serviceInterestedIn"
                  required
                  aria-label="What do you need?"
                  value={serviceInterestedIn}
                  onChange={(e) =>
                    setServiceInterestedIn(e.target.value as ContactServiceOption)
                  }
                  className={`${styles.select} ${
                    !serviceInterestedIn ? styles.selectPlaceholder : ''
                  }`}
                  data-testid="contact-input-service"
                >
                  <option value="">What do you need? *</option>
                  {CONTACT_SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {fieldErrors.serviceInterestedIn ? (
<<<<<<< HEAD
                  <p className={styles.fieldError}>{fieldErrors.serviceInterestedIn}</p>
=======
                  <p className={styles.fieldError}>
                    {fieldErrors.serviceInterestedIn}
                  </p>
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                ) : null}
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <select
                id="contact-budget"
                name="monthlyBudget"
                required
                aria-label="Monthly budget"
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(e.target.value)}
                className={`${styles.select} ${
                  !monthlyBudget ? styles.selectPlaceholder : ''
                }`}
                data-testid="contact-input-budget"
              >
                <option value="">Monthly budget *</option>
                {MONTHLY_BUDGET_OPTIONS.map((tier) => (
                  <option key={tier} value={tier}>
                    {tier}
                  </option>
                ))}
              </select>
              {fieldErrors.monthlyBudget ? (
                <p className={styles.fieldError} data-testid="contact-error-budget">
                  {fieldErrors.monthlyBudget}
                </p>
              ) : null}
            </div>

            <div className={styles.fieldGroup}>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                aria-label="Who do you want to reach? Job titles, industries, regions"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={styles.textarea}
                placeholder="Who do you want to reach? Job titles, industries, regions"
                data-testid="contact-input-message"
              />
              {fieldErrors.message ? (
                <p className={styles.fieldError} data-testid="contact-error-message">
                  {fieldErrors.message}
                </p>
              ) : null}
            </div>

            <div className={styles.fieldGroup}>
              <input
                id="contact-referral"
                name="referralSource"
                type="text"
                aria-label="How did you hear about us?"
                value={referralSource}
                onChange={(e) => setReferralSource(e.target.value)}
                className={styles.input}
                placeholder="How did you hear about us?"
                data-testid="contact-input-referral"
              />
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
                  By submitting this form, you agree to our{' '}
                  <Link href="/privacy-policy" className={styles.privacyLink}>
                    Privacy Policy
                  </Link>{' '}
                  *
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
                <strong>Enquiry submitted successfully.</strong>
                <span>
                  Reference ID: <code>{receipt.referenceCode}</code> — Thank you,{' '}
                  {receipt.fullName}. Our team will follow up regarding{' '}
                  {receipt.serviceInterestedIn}.
                </span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitBtn}
              data-testid="contact-submit-button"
            >
              {isSubmitting ? 'Sending...' : "Let's Connect"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
