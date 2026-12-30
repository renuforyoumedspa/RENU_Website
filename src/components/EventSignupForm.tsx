'use client';

import { useState } from 'react';
import { trackRenuEvent } from '@/lib/analytics';
import styles from './EventSignupForm.module.css';

const NETLIFY_FORM_ENDPOINT = '/__forms.html';

export default function EventSignupForm({ buttonLabel = 'Notify Me About New Events' }: { buttonLabel?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    setSending(true);
    setError(false);

    try {
      const response = await fetch(NETLIFY_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString()
      });

      if (!response.ok) throw new Error(`Event signup failed: ${response.status}`);

      trackRenuEvent('sign_up', { method: 'event_updates' });
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className={styles.success} role="status">
        <span className={styles.successMark} aria-hidden="true">✓</span>
        <div>
          <h3>You&apos;re on the event list.</h3>
          <p>We&apos;ll use the email you provided to share future RENU seminar dates and RSVP links.</p>
        </div>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      name="event-updates"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value="event-updates" />
      <p hidden>
        <label>Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>

      <div className={styles.fields}>
        <label className={styles.field}>
          <span>Name</span>
          <input type="text" name="name" autoComplete="name" placeholder="Your name" required />
        </label>

        <label className={styles.field}>
          <span>Email</span>
          <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
        </label>

        <label className={styles.field}>
          <span>Preferred location</span>
          <select name="location" defaultValue="Either clinic">
            <option>Either clinic</option>
            <option>Tequesta</option>
            <option>Stuart</option>
          </select>
        </label>
      </div>

      <label className={styles.consent}>
        <input type="checkbox" name="consent" value="yes" required />
        <span>Yes, email me RENU event announcements and invitation links. I can ask to be removed at any time.</span>
      </label>

      {error && (
        <p className={styles.error} role="alert">
          Sorry, that did not send. Please try again or call <a href="tel:5614066123">561-406-6123</a>.
        </p>
      )}

      <button className={styles.button} type="submit" disabled={sending}>
        {sending ? 'Joining…' : buttonLabel}
      </button>
    </form>
  );
}
