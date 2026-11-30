import type { Metadata } from 'next';
import { Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import { BUSINESS, whatsappUrl } from '@/lib/business';
import { ContactForm } from '@/components/Forms';

export const metadata: Metadata = { title: 'Contact Qatar AC Repair Service', description: 'Call, WhatsApp or email Qatar A/C Repair Service for 24/7 AC repair and maintenance across Qatar.' };

export default function ContactPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Talk to our team</span><h1>Contact Qatar A/C Repair Service</h1><p>Call, WhatsApp or send a message. Service enquiries are welcome any time, across Qatar.</p></div></section><section className="section"><div className="container contact-layout"><div className="contact-info"><span className="eyebrow">Contact details</span><h2>We’re available 24/7</h2><p>Tell us your area and what your AC needs. We serve residential and commercial customers across Qatar.</p><a className="contact-detail" href={BUSINESS.phoneHref}><span><Phone/></span><small>PHONE</small><strong>{BUSINESS.phone}</strong><em>Call our team</em></a><a className="contact-detail" href={whatsappUrl()} target="_blank" rel="noreferrer"><span><MessageCircle/></span><small>WHATSAPP</small><strong>{BUSINESS.phone}</strong><em>Send a WhatsApp enquiry</em></a><a className="contact-detail" href={`mailto:${BUSINESS.email}`}><span><Mail/></span><small>EMAIL</small><strong>{BUSINESS.email}</strong><em>Send us an email</em></a><div className="contact-detail non-link"><span><Clock3/></span><small>AVAILABILITY</small><strong>24 hours a day, 7 days a week</strong></div><div className="contact-detail non-link"><span><MapPin/></span><small>SERVICE COVERAGE</small><strong>All over Qatar</strong></div><Link className="text-link" href="/book-service">Prefer a service request form? <span>Request a service →</span></Link></div><div className="contact-form-card"><ContactForm /></div></div></section></>;
}
