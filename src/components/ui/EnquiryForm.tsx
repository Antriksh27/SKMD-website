'use client';

import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send, MessageCircle } from 'lucide-react';

const CLINIC_EMAIL = 'hello@skmdclinic.com';
const WHATSAPP_NUMBER = '919084700127';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function EnquiryForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [concern, setConcern] = useState('');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    concern: string;
    whatsappHref: string;
  } | null>(null);

  const buildWhatsAppHref = (fields: {
    name: string;
    phone: string;
    email: string;
    concern: string;
    message: string;
  }) => {
    const text = [
      'Hello SK|MD Clinic, I am submitting an enquiry:',
      `Name: ${fields.name}`,
      `Phone: ${fields.phone}`,
      `Email: ${fields.email}`,
      `Area of Concern: ${fields.concern}`,
      `Message: ${fields.message}`,
    ].join('\n');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoHref = () => {
    const subject = `SK|MD Clinic Enquiry — ${concern || 'General'} (${name || 'Patient'})`;
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Area of Concern: ${concern}`,
      '',
      message,
    ].join('\n');
    return `mailto:${CLINIC_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmed = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      concern: concern.trim(),
      message: message.trim(),
    };

    if (!trimmed.name || !trimmed.phone || !trimmed.email || !trimmed.concern || !trimmed.message) {
      setStatus('error');
      setErrorMsg('Please fill out all fields before submitting.');
      return;
    }

    if (trimmed.phone.replace(/\D/g, '').length < 7) {
      setStatus('error');
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }

    setStatus('submitting');

    try {
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...trimmed, _honey: honey }),
      });

      const apiData = (await apiRes.json().catch(() => ({}))) as {
        ok?: boolean;
        mode?: string;
        error?: string;
      };

      if (!apiRes.ok || !apiData.ok) {
        throw new Error(apiData.error || 'Could not submit your enquiry.');
      }

      if (apiData.mode === 'formsubmit') {
        const fsRes = await fetch(`https://formsubmit.co/ajax/${CLINIC_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmed.name,
            phone: trimmed.phone,
            email: trimmed.email,
            concern: trimmed.concern,
            message: trimmed.message,
            _subject: `New SK|MD Clinic Enquiry — ${trimmed.concern} (${trimmed.name})`,
            _replyto: trimmed.email,
            _template: 'table',
          }),
        });

        const fsData = (await fsRes.json().catch(() => ({}))) as {
          success?: boolean | string;
          message?: string;
        };

        if (!fsRes.ok || fsData.success === false || fsData.success === 'false') {
          throw new Error(
            fsData.message || 'Unable to deliver enquiry right now.'
          );
        }
      }

      setSubmittedSummary({
        name: trimmed.name,
        concern: trimmed.concern,
        whatsappHref: buildWhatsAppHref(trimmed),
      });
      setStatus('success');
      setName('');
      setPhone('');
      setEmail('');
      setConcern('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to submit online right now. Please reach us directly below.'
      );
    }
  };

  if (status === 'success' && submittedSummary) {
    return (
      <div className="space-y-6 py-4">
        <div className="flex items-start gap-3.5 p-5 rounded-2xl bg-accent/10 border border-accent/25">
          <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h4 className="font-sans text-base sm:text-lg font-medium text-foreground">
              Enquiry Sent Successfully
            </h4>
            <p className="text-sm text-foreground/75 font-light leading-relaxed">
              Thank you, {submittedSummary.name}. Your enquiry regarding{' '}
              <span className="font-medium text-foreground">{submittedSummary.concern}</span> has been
              received. Our clinic team will contact you shortly during clinic hours (Mon–Sat, 11:00 AM – 7:00 PM).
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={submittedSummary.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-sans font-bold uppercase text-[10px] tracking-[0.22em] px-6 py-3.5 rounded-full transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Message on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setSubmittedSummary(null);
            }}
            className="inline-flex items-center justify-center border border-accent/30 text-foreground hover:border-accent font-sans font-bold uppercase text-[10px] tracking-[0.22em] px-6 py-3.5 rounded-full transition-colors"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6" noValidate>
      {/* Anti-spam honeypot */}
      <input
        type="text"
        name="_honey"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {status === 'error' && errorMsg && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 space-y-3"
        >
          <div className="flex items-start gap-2.5 text-sm">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
          <div className="flex flex-wrap gap-2.5 pl-6">
            <a
              href={buildWhatsAppHref({ name, phone, email, concern, message })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] px-4 py-2 rounded-full bg-[#25D366] text-white hover:bg-[#1EBE5D] transition-colors"
            >
              Send via WhatsApp
            </a>
            <a
              href={buildMailtoHref()}
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] px-4 py-2 rounded-full bg-white border border-red-300 text-red-900 hover:bg-red-100 transition-colors"
            >
              Open Email App
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground/60 block"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={status === 'submitting'}
            className="w-full text-base bg-background/50 border border-accent/20 rounded-full px-5 sm:px-6 py-3 focus:outline-none focus:border-accent transition-colors disabled:opacity-60"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="phone"
            className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground/60 block"
          >
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={status === 'submitting'}
            className="w-full text-base bg-background/50 border border-accent/20 rounded-full px-5 sm:px-6 py-3 focus:outline-none focus:border-accent transition-colors disabled:opacity-60"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="email"
          className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground/60 block"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === 'submitting'}
          className="w-full text-base bg-background/50 border border-accent/20 rounded-full px-5 sm:px-6 py-3 focus:outline-none focus:border-accent transition-colors disabled:opacity-60"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="concern"
          className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground/60 block"
        >
          Area of Concern
        </label>
        <div className="relative">
          <select
            id="concern"
            name="concern"
            required
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            disabled={status === 'submitting'}
            className="w-full text-base bg-background/50 border border-accent/20 rounded-full px-5 sm:px-6 py-3 pr-10 focus:outline-none focus:border-accent transition-colors appearance-none disabled:opacity-60"
          >
            <option value="" disabled>
              Select an option
            </option>
            <option value="Skin">Skin</option>
            <option value="Hair">Hair</option>
            <option value="Mind-Skin">Mind-Skin</option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
          <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-foreground/50 text-xs">
            ▼
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="message"
          className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground/60 block"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={status === 'submitting'}
          className="w-full text-base bg-background/50 border border-accent/20 rounded-3xl px-5 sm:px-6 py-4 focus:outline-none focus:border-accent transition-colors resize-none disabled:opacity-60"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full inline-flex items-center justify-center gap-2.5 bg-foreground text-background font-sans font-bold uppercase text-[10px] tracking-[0.3em] py-4 rounded-full hover:bg-accent transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending Enquiry...
          </>
        ) : (
          <>
            <Send className="w-3.5 h-3.5" />
            Submit Enquiry
          </>
        )}
      </button>
    </form>
  );
}
