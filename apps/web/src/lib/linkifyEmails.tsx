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
        <a key={i} href={`mailto:${part}`}>
          {part}
        </a>
      );
    }
    return part;
  });
}
