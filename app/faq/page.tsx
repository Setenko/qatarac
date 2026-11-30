import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FAQS } from '@/lib/business';
import { ContactActions } from '@/components/SiteChrome';
import { FaqList } from '@/components/Forms';

export const metadata: Metadata = { title: 'AC Repair FAQs in Qatar', description: 'Answers to common questions about 24/7 AC repair, Qatar-wide coverage, split, window and duct servicing, and how to contact us.' };

export default function FaqPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Frequently asked questions</span><h1>AC Service Questions, Answered</h1><p>Information about our services and the easiest ways to contact the team.</p></div></section><section className="section"><div className="container faq-page-layout"><div><span className="eyebrow">Need a hand?</span><h2>Get in touch any time.</h2><p>Our team is available 24 hours a day, 7 days a week across Qatar.</p><ContactActions/><Link href="/book-service" className="text-link faq-book-link">Request a service <ArrowUpRight size={15}/></Link></div><FaqList items={FAQS}/></div></section></>;
}
