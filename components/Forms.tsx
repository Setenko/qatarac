'use client';

import { FormEvent, useState } from 'react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { BUSINESS, SERVICES, whatsappUrl } from '@/lib/business';
import { createInquiry, getInquiries, saveInquiries } from '@/lib/demo-store';

export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="faq-list">{items.map((item, index) => <details className="faq-item" key={item.question} open={index === 0}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div>;
}

export function ServiceRequestForm({ initialService = '' }: { initialService?: string }) {
  const [reference, setReference] = useState('');
  const [error, setError] = useState('');
  const [waHref, setWaHref] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError('');
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const inquiry = createInquiry({
      name: String(data.get('name') || '').trim(), phone: String(data.get('phone') || '').trim(),
      whatsapp: String(data.get('whatsapp') || '').trim(), email: String(data.get('email') || '').trim(),
      service: String(data.get('service') || ''), acType: String(data.get('acType') || ''),
      units: Number(data.get('units') || 1), problem: String(data.get('problem') || '').trim(),
      date: String(data.get('date') || ''), time: String(data.get('time') || ''),
      area: String(data.get('area') || '').trim(), property: String(data.get('property') || '').trim(),
      notes: String(data.get('notes') || '').trim(),
    });
    try { saveInquiries([inquiry, ...getInquiries()]); }
    catch { setError('This browser could not save the demo request. Please contact us by phone or WhatsApp.'); return; }
    const message = `Hello, I sent a service request (${inquiry.reference}). My name is ${inquiry.name}. I need ${inquiry.service} for a ${inquiry.acType} AC in ${inquiry.area}. Please assist me.`;
    setWaHref(whatsappUrl(message)); setReference(inquiry.reference); form.reset();
  }
  if (reference) return <div className="success-panel"><CheckCircle2 size={36} /><p className="eyebrow">Request received · {reference}</p><h3>Thank you. Your request is saved in this demo.</h3><p>This is not a confirmed appointment. The company must respond to confirm a visit. For a direct conversation, continue on WhatsApp.</p><div className="contact-actions"><a className="button button-whatsapp" href={waHref} target="_blank" rel="noreferrer">Continue on WhatsApp <ArrowUpRight size={16} /></a><button className="button button-quiet" onClick={() => setReference('')}>Send another request</button></div></div>;
  return <form className="service-form" onSubmit={submit}>
    <div className="form-heading"><span className="eyebrow">Service request</span><h2>Tell us what your AC needs</h2><p>Share a few details and our team can follow up with you.</p></div>
    <div className="form-grid">
      <label>Customer name *<input name="name" autoComplete="name" required placeholder="Your name" /></label>
      <label>Phone number *<input name="phone" autoComplete="tel" type="tel" required placeholder="+974 …" /></label>
      <label>WhatsApp number <span className="optional">(optional)</span><input name="whatsapp" type="tel" placeholder="If different from phone" /></label>
      <label>Email <span className="optional">(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
      <label>AC service *<select name="service" required defaultValue={initialService}><option value="" disabled>Select a service</option>{SERVICES.map((service) => <option key={service.slug}>{service.shortTitle}</option>)}</select></label>
      <label>AC type *<select name="acType" required defaultValue=""><option value="" disabled>Select AC type</option><option>Split</option><option>Window</option><option>Duct</option><option>Other</option></select></label>
      <label>Number of AC units *<input name="units" type="number" min="1" max="99" required defaultValue="1" /></label>
      <label>Area in Qatar *<input name="area" required placeholder="Your area" /></label>
      <label>Preferred appointment date *<input name="date" type="date" required /></label>
      <label>Preferred time *<select name="time" required defaultValue=""><option value="" disabled>Select a preferred time</option><option>Morning</option><option>Afternoon</option><option>Evening</option><option>Any time — please discuss</option></select></label>
      <label className="form-wide">Building or villa information <span className="optional">(optional)</span><input name="property" placeholder="Building, villa or access details" /></label>
      <label className="form-wide">Describe the problem *<textarea name="problem" required rows={4} placeholder="What is the AC doing? When did you notice it?" /></label>
      <label className="form-wide">Additional notes <span className="optional">(optional)</span><textarea name="notes" rows={3} placeholder="Anything else we should know" /></label>
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <p className="form-disclaimer">Online requests are not confirmed appointments until the company responds. This demo stores enquiries only in this browser on this device.</p>
    <button className="button button-primary submit-button" type="submit">Send service request <ArrowUpRight size={17} /></button>
    <p className="form-callout">Prefer to speak now? <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
  </form>;
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = `Hello, my name is ${String(data.get('name'))}. My phone number is ${String(data.get('phone'))}. ${String(data.get('message'))}`;
    setSent(true);
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
    form.reset();
  }
  if (sent) return <div className="success-panel compact-success"><CheckCircle2 size={30} /><h3>WhatsApp is ready</h3><p>Your message has been prepared in WhatsApp. Send it there to contact the team.</p><button className="button button-quiet" onClick={() => setSent(false)}>Write another message</button></div>;
  return <form className="contact-form" onSubmit={submit}><label>Your name *<input name="name" required placeholder="Your name" /></label><label>Phone number *<input name="phone" type="tel" required placeholder="+974 …" /></label><label>Message *<textarea name="message" rows={4} required placeholder="How can our team help?" /></label><button className="button button-primary" type="submit">Continue on WhatsApp <ArrowUpRight size={16} /></button><p className="form-disclaimer">Your browser will open WhatsApp with your message prepared. No email is sent by this demo form.</p></form>;
}
