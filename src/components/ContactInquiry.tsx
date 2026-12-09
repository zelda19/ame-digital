'use client';

import { useState } from 'react';
import { siteConfig } from '../config/site';

const GOALS = [
  'Show my menu, services, or products clearly',
  'Get more Messenger or phone inquiries',
  'Replace an outdated or slow website',
  'Start with a free one-page preview',
];

export function ContactInquiry() {
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [goal, setGoal] = useState(GOALS[0]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const message = [
    `Hi Ame Digital, I would like to request a free one-page preview.`,
    businessName ? `Business: ${businessName}` : null,
    businessType ? `Type: ${businessType}` : null,
    `Goal: ${goal}`,
    notes ? `Notes: ${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="sf-inquiry-grid">
      <div className="sf-inquiry-info">
        <div className="sf-mono" style={{ color: 'var(--sf-accent)', marginBottom: 12 }}>
          Free preview offer
        </div>
        <h3
          style={{
            fontFamily: 'var(--sf-font-display)',
            fontSize: '1.75rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            margin: '0 0 16px',
          }}
        >
          See your business online before paying anything.
        </h3>
        <p style={{ color: 'var(--sf-muted)', margin: '0 0 24px' }}>
          {siteConfig.pilotOffer.summary}
        </p>
        <div
          style={{
            borderTop: '1px solid var(--sf-border)',
            paddingTop: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            fontSize: '0.875rem',
            color: 'var(--sf-muted)',
          }}
        >
          <div>
            <strong style={{ color: 'var(--sf-ink)' }}>Location:</strong> {siteConfig.location}
          </div>
          <div>
            <strong style={{ color: 'var(--sf-ink)' }}>Turnaround:</strong> Preview ready in 2 to 3 days
          </div>
        </div>
      </div>

      <div className="sf-inquiry-form-wrap">
        <div className="sf-form-grid">
          <div className="sf-field">
            <label htmlFor="sf-biz-name" className="sf-label">
              Business name
            </label>
            <input
              id="sf-biz-name"
              type="text"
              className="sf-input"
              placeholder="e.g. Kape San Mateo"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
            />
          </div>

          <div className="sf-field">
            <label htmlFor="sf-biz-type" className="sf-label">
              Business type
            </label>
            <input
              id="sf-biz-type"
              type="text"
              className="sf-input"
              placeholder="e.g. Coffee shop, clinic, repair"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
            />
          </div>

          <div className="sf-field sf-field-full">
            <label htmlFor="sf-goal" className="sf-label">
              Primary goal
            </label>
            <select
              id="sf-goal"
              className="sf-select"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            >
              {GOALS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="sf-field sf-field-full">
            <label htmlFor="sf-notes" className="sf-label">
              Optional notes (hours, location, or links)
            </label>
            <textarea
              id="sf-notes"
              rows={2}
              className="sf-textarea"
              placeholder="Anything you want included on the preview..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        <div className="sf-label" style={{ marginBottom: 8 }}>
          Generated message
        </div>
        <div className="sf-message-preview">{message}</div>

        <div className="sf-form-actions">
          <button type="button" className="sf-btn-primary" onClick={handleCopy}>
            Copy message
          </button>
          {siteConfig.messengerUrl ? (
            <a
              href={siteConfig.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sf-btn-secondary"
            >
              Open Messenger
            </a>
          ) : null}
          {copied ? <span className="sf-status-note">Copied to clipboard</span> : null}
        </div>
      </div>
    </div>
  );
}
