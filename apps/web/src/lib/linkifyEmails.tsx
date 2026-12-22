import type { ReactNode } from 'react';

const EMAIL_PATTERN = /([\w.+-]+@[\w-]+\.[\w.-]+[a-zA-Z]{2,})/g;

/**
 * Converts plain-text email addresses inside copy into clickable `mailto:` links
 * using pure React nodes (no HTML string injection).
 */
export function linkifyEmails(text: string): ReactNode {
  const parts = text.split(EMAIL_PATTERN);
  if (parts.length === 1) return text;

  return parts.map((part, i) => {
    if (i % 2 === 1) {
      return (
        <a
          key={i}
          href={`mailto:${part}`}
          title={`Send email to ${part}`}
          style={{
            position: 'relative',
            zIndex: 3,
            color: 'var(--df-brand-blue, #0b63ce)',
            textDecoration: 'underline',
            textDecorationThickness: '1.5px',
            textUnderlineOffset: '3px',
            cursor: 'pointer',
            pointerEvents: 'auto',
            fontWeight: 600,
          }}
        >
          {part}
        </a>
      );
    }
    return part;
  });
}
