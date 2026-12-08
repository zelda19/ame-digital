'use client';

import { useEffect, useId, useState } from 'react';
import { copyText } from './copyText';
import { CheckIcon, CopyIcon, MessageIcon, PhoneIcon } from './Icons';

export default function DemoInquiry({
  businessName,
  items,
  messengerLabel = 'Messenger (demo)',
  phoneDisplay = '0917 555 0100 (sample)',
}: {
  businessName: string;
  items: string[];
  messengerLabel?: string;
  phoneDisplay?: string;
}) {
  const options = items.length > 0 ? [...items, 'General question'] : ['General question'];
  const [selectedItem, setSelectedItem] = useState(options[0]);
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [justUpdated, setJustUpdated] = useState(false);
  const [demoNotice, setDemoNotice] = useState('');
  const id = useId();

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!justUpdated) return;
    const timer = window.setTimeout(() => setJustUpdated(false), 550);
    return () => window.clearTimeout(timer);
  }, [justUpdated]);

  useEffect(() => {
    function onSelect(event: Event) {
      const picked = (event as CustomEvent<string>).detail;
      if (typeof picked === 'string' && picked.length > 0) {
        setSelectedItem(picked);
        setJustUpdated(true);
      }
    }
    window.addEventListener('demo-select-item', onSelect);
    return () => window.removeEventListener('demo-select-item', onSelect);
  }, []);

  const trimmedNote = customerNote.trim();
  const message = `Hello ${businessName}, I saw your page and wanted to ask about ${selectedItem}.${trimmedNote ? ` ${trimmedNote}` : ''}`;

  async function handleCopy() {
    if (await copyText(message)) {
      setCopied(true);
    }
  }

  return (
    <div className="inquiry-panel">
      <h3>Try a sample inquiry</h3>
      <p className="panel-intro">
        Build a message the way a local customer would, then copy it before opening Messenger.
      </p>
      <div className="inquiry-form">
        <div className="field">
          <label htmlFor={`${id}-item`}>Service or item</label>
          <select
            id={`${id}-item`}
            value={selectedItem}
            onChange={event => {
              setSelectedItem(event.target.value);
              setJustUpdated(true);
            }}
          >
            {options.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor={`${id}-note`}>Preferred time or question (optional)</label>
          <input
            id={`${id}-note`}
            type="text"
            value={customerNote}
            onChange={event => setCustomerNote(event.target.value)}
            placeholder="Saturday morning availability"
          />
        </div>
      </div>
      <div className="preview-block">
        <span className="preview-label">Sample message to copy</span>
        <pre className="message-preview" data-updated={justUpdated ? 'true' : undefined}>
          {message}
        </pre>
      </div>
      <div className="action-row">
        <button type="button" className="button" onClick={handleCopy}>
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? 'Copied' : 'Copy sample message'}
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={() =>
            setDemoNotice(
              `Demo only (${messengerLabel}): on a live client site, customers copy this message and tap Open Messenger to paste and send it directly to your page.`,
            )
          }
        >
          <MessageIcon />
          Messenger (Demo)
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={() =>
            setDemoNotice(
              `Demo only (${phoneDisplay}): on a live client site, this dials the business directly on a phone.`,
            )
          }
        >
          <PhoneIcon />
          Call (Demo)
        </button>
      </div>
      <p className="status-note" role="status" aria-live="polite">
        {demoNotice || 'Demo only. No message or call will be sent.'}
      </p>
    </div>
  );
}
