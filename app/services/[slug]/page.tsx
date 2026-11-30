import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { BUSINESS, SERVICES } from '@/lib/business';
import { ContactActions } from '@/components/SiteChrome';
import { FaqList, ServiceRequestForm } from '@/components/Forms';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return SERVICES.map(({ slug }) => ({ slug })); }
function getService(slug: string) { return SERVICES.find((service) => service.slug === slug); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: 'Service not found', robots: { index: false, follow: false } };
  const socialTitle = `${service.title} | 24/7 Qatar-wide service`;
  return {
    title: service.title,
    description: service.description,
    keywords: [service.title, `${service.shortTitle} Qatar`, 'AC service Qatar'],
    openGraph: { type: 'website', title: socialTitle, description: service.description, siteName: BUSINESS.name },
    twitter: { card: 'summary', title: socialTitle, description: service.description },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = SERVICES.filter((item) => item.slug !== service.slug).slice(0, 3);
  const serviceSchema = { '@context': 'https://schema.org', '@type': 'Service', name: service.title, serviceType: service.shortTitle, description: service.description, areaServed: { '@type': 'Country', name: 'Qatar' }, provider: { '@type': 'HVACBusiness', name: BUSINESS.name, telephone: BUSINESS.phone, email: BUSINESS.email } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c') }} /><section className="service-detail-hero"><div className="service-detail-image" style={{ backgroundImage: `url('${service.image}')` }} /><div className="service-detail-shade"/><div className="container service-detail-copy"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{service.shortTitle}</span></div><span className="eyebrow eyebrow-light">24/7 · Qatar-wide service</span><h1>{service.headline}</h1><p>{service.description}</p><ContactActions message={service.whatsappMessage}/></div></section><section className="service-summary-band"><div className="container service-summary-inner"><span><i className="status-dot"/> Residential &amp; commercial</span><span>All over Qatar</span><span>Available 24 hours · 7 days a week</span></div></section><section className="section service-content"><div className="container service-content-layout"><div><span className="eyebrow">Service information</span><h2>What to know about {service.shortTitle.toLowerCase()}</h2><p>{service.description}</p><h3>Common AC problems</h3><ul className="check-list">{service.problems.map((item)=><li key={item}><Check size={16}/>{item}</li>)}</ul><h3>What the service includes</h3><ul className="check-list">{service.includes.map((item)=><li key={item}><Check size={16}/>{item}</li>)}</ul><h3>Why request this service?</h3><ul className="check-list">{service.benefits.map((item)=><li key={item}><Check size={16}/>{item}</li>)}</ul></div><aside className="service-sidebar"><div className="service-sidebar-image"><img src={service.image} alt={service.imageAlt}/></div><span className="eyebrow">Request help</span><h3>Talk to our team about your AC.</h3><p>Share what you have noticed and your area in Qatar.</p><ContactActions compact message={service.whatsappMessage}/><Link href="/book-service" className="text-link">Use the service request form <ArrowUpRight size={15}/></Link></aside></div></section><section className="section service-faq"><div className="container service-faq-layout"><div><span className="eyebrow">Service FAQs</span><h2>Questions about {service.shortTitle.toLowerCase()}?</h2></div><FaqList items={service.faqs}/></div></section><section className="section related-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">More AC support</span><h2>Related services</h2></div><Link className="text-link" href="/services">All services <ArrowRight size={15}/></Link></div><div className="related-grid">{related.map((item)=><Link className="related-card" href={`/services/${item.slug}`} key={item.slug}><span>{item.shortTitle}</span><ArrowRight size={17}/></Link>)}</div></div></section><section className="section service-form-section" id="request-service"><div className="container form-page-layout"><div className="form-aside"><span className="eyebrow">Request this service</span><h2>Tell us about your {service.shortTitle.toLowerCase()} needs.</h2><p>Send your preferences and the team can follow up to arrange service.</p><div className="aside-note"><strong>Appointment note</strong><p>Submitting a request does not confirm a service visit. The company must respond to confirm arrangements.</p></div></div><ServiceRequestForm initialService={service.shortTitle}/></div></section></>;
}
