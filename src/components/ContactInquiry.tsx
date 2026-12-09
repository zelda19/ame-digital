'use client';

import { useEffect, useId, useState } from 'react';
import type { SiteContactConfig } from '../config/site';
import { copyText } from './copyText';
import { CheckIcon, CopyIcon, MailIcon, MessageIcon, PhoneIcon } from './Icons';

const BUSINESS_TYPES = [
  'Café / Food',
  'Vet / Clinic',
  'Salon / Grooming',
  'Repair / Shop',
  'Other',
];

export default function ContactInquiry({ siteConfig }: { siteConfig: SiteContactConfig }) {
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [area, setArea] = useState('');
  const [questions, setQuestions] = useState('');
  const [copied, setCopied] = useState(false);
  const id = useId();

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const message = [
    `Hello ${siteConfig.brandName}, I would like to ask about the free 1-page website preview.`,
    `Business: ${businessName.trim() || 'My local business'} (${businessType})`,
    `Location: ${area.trim() || siteConfig.location}`,
    `Top customer questions: ${questions.trim() || 'Services, prices, and opening hours'}`,
  ].join('\n');

  async function handleCopy() {
    if (await copyText(message)) {
      setCopied(true);
    }
  }

  return (
    <div className="inquiry-panel">
      <h3>Prepare your inquiry message</h3>
      <p className="panel-intro">
        Fill in what you have, copy the message, and paste it when you reach out.
      </p>
      <div className="inquiry-form inquiry-form-grid">
        <div className="field">
          <label htmlFor={`${id}-name`}>Business name</label>
          <input
            id={`${id}-name`}
            type="text"
            value={businessName}
            onChange={event => setBusinessName(event.target.value)}
            placeholder="Banaba Brew Café"
          />
        </div>
        <div className="field">
          <label htmlFor={`${id}-type`}>Business type</label>
          <select
            id={`${id}-type`}
            value={businessType}
            onChange={event => setBusinessType(event.target.value)}
          >
            {BUSINESS_TYPES.map(type => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor={`${id}-area`}>Town or barangay in Rizal</label>
          <input
            id={`${id}-area`}
            type="text"
            value={area}
            onChange={event => setArea(event.target.value)}
            placeholder="Banaba or Ampid 1"
          />
        </div>
        <div className="field">
          <label htmlFor={`${id}-questions`}>What customers ask most</label>
          <input
            id={`${id}-questions`}
            type="text"
            value={questions}
            onChange={event => setQuestions(event.target.value)}
            placeholder="Menu prices and opening hours"
          />
        </div>
      </div>
      <div className="preview-block">
        <span className="preview-label">Message preview</span>
        <pre className="message-preview">{message}</pre>
      </div>
      <div className="action-row">
        <button type="button" className="button" onClick={handleCopy}>
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? 'Message copied. Paste it in Messenger' : 'Copy message'}
        </button>
        {siteConfig.messengerUrl && (
          <a
            className="button-secondary"
            href={siteConfig.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageIcon />
            Open Messenger
          </a>
        )}
        {siteConfig.phone && (
          <a className="button-secondary" href={siteConfig.phone.href}>
            <PhoneIcon />
            Call / SMS ({siteConfig.phone.display})
          </a>
        )}
        {siteConfig.email && (
          <a
            className="button-secondary"
            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent('Free 1-page website preview inquiry')}&body=${encodeURIComponent(message)}`}
          >
            <MailIcon />
            Email us
          </a>
        )}
      </div>
      <p className="status-note" role="status" aria-live="polite">
        {siteConfig.messengerUrl
          ? 'Step 1: Copy your message first. Step 2: Open Messenger and paste it.'
          : 'Copy your prepared message above, then paste it into Messenger when we connect.'}
      </p>
    </div>
  );
}
