'use client';

import { useState } from 'react';
import content from '@/data/content.json';

export default function Contact() {
  const { contact, footer, site } = content;
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          projectType: data.get('projectType'),
          message: data.get('message'),
          _subject: `New Project Inquiry: ${data.get('projectType')}`,
        }),
      });
      if (!res.ok) throw new Error(`formsubmit responded ${res.status}`);
    } catch {
      // Keep what they typed on screen and point them at a channel that works.
      setStatus('error');
      return;
    }
    form.reset();
    setStatus('sent');
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div>
          <h2 id="contact-heading">{contact.heading}</h2>
          <p className="contact-text">{contact.paragraph}</p>
          <ul className="channels">
            <li>
              <span>WhatsApp</span>
              <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">{contact.whatsapp.label}</a>
            </li>
            {contact.channels.map((c) => (
              <li key={c.label}>
                <span>{c.label}</span>
                <a
                  href={c.href}
                  {...(c.href.startsWith('mailto') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {c.value}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="cf-name">Name</label>
            <input id="cf-name" name="name" required autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="cf-email">Email</label>
            <input id="cf-email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="cf-type">What do you need?</label>
            <select id="cf-type" name="projectType" required defaultValue="">
              <option value="" disabled>Choose a service</option>
              {contact.projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="cf-message">The problem, the timeline and any constraints</label>
            <textarea id="cf-message" name="message" required rows={5} />
          </div>
          <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending' : 'Send message'}
          </button>
          <div role="status">
            {status === 'sent' && <p className="form-note">Message sent. You will hear back within 24 hours.</p>}
            {status === 'error' && (
              <p className="form-note">
                The message was not sent, and what you wrote is still in the form. Try again, or email{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            )}
          </div>
        </form>
      </div>

      <footer className="container site-footer">
        <p>© {new Date().getFullYear()} {footer.copyrightName}</p>
        <ul>
          {footer.social.map((s) => (
            <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
          ))}
        </ul>
      </footer>
    </section>
  );
}
