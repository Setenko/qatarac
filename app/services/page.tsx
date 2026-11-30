import type { Metadata } from 'next';
import { SERVICES } from '@/lib/business';
import { ServiceCard } from '@/components/SiteChrome';

export const metadata: Metadata = { title: 'Our AC Services Across Qatar', description: 'Explore AC repair, cleaning, maintenance, gas filling, component replacement, split, window, and duct servicing across Qatar.' };

export default function ServicesPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Service directory · All over Qatar</span><h1>AC Repair &amp; Maintenance Services</h1><p>Choose a service to learn more or contact us to discuss what your air-conditioning system needs.</p></div></section><section className="section"><div className="container services-grid">{SERVICES.map((service) => <ServiceCard key={service.slug} title={service.shortTitle} description={service.cardDescription} href={`/services/${service.slug}`} image={service.image} imageAlt={service.imageAlt} message={service.whatsappMessage} />)}</div></section></>;
}
