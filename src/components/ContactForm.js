'use client';

import { useState } from 'react';
import { Send, Copy, Check, Mail } from 'lucide-react';

const CONTACT_EMAIL = 'contact@sandcalculator.online';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Calculator question');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const subject = `[Sand Calculator] ${topic}${name ? ` — ${name}` : ''}`;
  const body = `${message}\n\n---\nName: ${name || '(not given)'}\nReply to: ${email || '(not given)'}`;

  const validate = () => {
    if (!message.trim()) {
      setError('Please write a short message first.');
      return false;
    }
    setError('');
    return true;
  };

  const openGmail = () => {
    if (!validate()) return;
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const openMailApp = () => {
    if (!validate()) return;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(`Copy failed — the address is ${CONTACT_EMAIL}`);
    }
  };

  return (
    <div id="send-message" className="card-glass p-8 mt-8 scroll-mt-24">
      <h2 className="text-2xl font-bold text-white mb-2">Send us a message</h2>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed">
        Fill this in and choose how to send it. “Send with Gmail” opens Gmail in a new tab with everything pre-filled — just press send there. No account or sign-up needed on this site.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-sm font-semibold text-gray-300 mb-1.5">Your name</span>
          <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Alex" autoComplete="name" />
        </label>
        <label className="block">
          <span className="block text-sm font-semibold text-gray-300 mb-1.5">Your email (for our reply)</span>
          <input className="input-field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
        </label>
      </div>
      <label className="block mt-4">
        <span className="block text-sm font-semibold text-gray-300 mb-1.5">Topic</span>
        <select className="input-field" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>Calculator question</option>
          <option>Correction / error report</option>
          <option>New calculator suggestion</option>
          <option>Blog guide feedback</option>
          <option>Business / advertising</option>
          <option>Other</option>
        </select>
      </label>
      <label className="block mt-4">
        <span className="block text-sm font-semibold text-gray-300 mb-1.5">Message</span>
        <textarea
          className="input-field min-h-[140px]"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="For a calculation question, include the calculator you used, your measurements, the sand type, and the result you expected."
        />
      </label>
      {error && <p className="text-red-600 text-sm font-medium mt-3">{error}</p>}
      <div className="flex flex-wrap gap-3 mt-6">
        <button type="button" onClick={openGmail} className="btn-primary inline-flex items-center gap-2 text-sm">
          <Send className="w-4 h-4" /> Send with Gmail
        </button>
        <button type="button" onClick={openMailApp} className="btn-secondary inline-flex items-center gap-2 text-sm">
          <Mail className="w-4 h-4" /> Open email app
        </button>
        <button type="button" onClick={copyEmail} className="btn-secondary inline-flex items-center gap-2 text-sm">
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy email address'}
        </button>
      </div>
    </div>
  );
}
