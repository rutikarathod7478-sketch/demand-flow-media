'use client';

import { useState, type FormEvent } from 'react';
import styles from './Admin.module.css';

export interface AdminLoginProps {
  onSuccess: (email: string) => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as {
        success?: boolean;
        data?: { email?: string };
        error?: { message?: string };
      };

      if (!res.ok || !json.success) {
        setError(json.error?.message || 'Invalid credentials.');
        return;
      }

      onSuccess(json.data?.email || email);
    } catch {
      setError('Unable to sign in right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.adminPanel}>
      <main className={styles.loginPage}>
        <section className={styles.loginCard} aria-labelledby="admin-login-heading">
          <div className={styles.loginBrandRow}>
            <div className={styles.loginLogoBox}>
              <img
                src="/images/brand/demandflow-logo.svg"
                alt="DemandFlow Media logo"
                className={styles.loginLogoImg}
              />
            </div>
            <span className={styles.loginBadge}>Admin Portal</span>
            <h1 id="admin-login-heading" className={styles.loginTitle}>
              Admin Panel Sign In
            </h1>
            <p className={styles.loginSubtitle}>
              Manage blogs, categories, authors, media, navbar, footer, inbound leads, and
              careers.
            </p>
          </div>

          <form onSubmit={handleSubmit} className={styles.sectionBox}>
            {error ? (
              <div
                className={styles.alertError}
                role="alert"
                data-testid="admin-login-error"
              >
                {error}
              </div>
            ) : null}

            <div className={styles.field}>
              <label htmlFor="admin-email" className={styles.label}>
                Admin Username / Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                placeholder="DemandMedia1205@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                data-testid="admin-login-email"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="admin-password" className={styles.label}>
                Password
              </label>
              <div className={styles.inlineActions}>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={styles.input}
                  style={{ flex: 1 }}
                  data-testid="admin-login-password"
                />
                <button
                  type="button"
                  className={styles.subtleBtn}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={styles.primaryBtn}
              data-testid="admin-login-submit"
            >
              {submitting ? 'Signing in...' : 'Sign In to Admin Panel'}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
