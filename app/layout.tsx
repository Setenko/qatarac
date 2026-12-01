import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import './globals.css';
import { Footer, FloatingActions, Header } from '@/components/SiteChrome';
import { BUSINESS } from '@/lib/business';

export const metadata: Metadata = {
  title: { default: 'AC Repair Qatar | Qatar A/C Repair Service', template: '%s | Qatar A/C Repair Service' },
  description: 'Professional AC repair, cleaning and maintenance across Qatar. Available 24 hours a day, 7 days a week. Call or WhatsApp +974 5547 4323.',
  keywords: ['AC repair Qatar', 'AC maintenance Qatar', 'AC cleaning Qatar', 'AC gas filling Qatar', '24 hour AC repair Qatar'],
  applicationName: BUSINESS.name,
  openGraph: { type: 'website', siteName: BUSINESS.name, title: 'Professional AC Repair & Maintenance in Qatar — 24/7', description: 'AC repair, cleaning and maintenance across Qatar. Call or WhatsApp our team any time.' },
  twitter: { card: 'summary_large_image', title: 'Professional AC Repair in Qatar — 24/7', description: 'AC repair, cleaning and maintenance across Qatar.' },
  robots: { index: true, follow: true },
};

const localBusinessSchema = {
  '@context': 'https://schema.org', '@type': 'HVACBusiness', name: BUSINESS.name,
  telephone: BUSINESS.phone, email: BUSINESS.email,
  areaServed: { '@type': 'Country', name: 'Qatar' },
  openingHours: ['Mo-Su 00:00-23:59'],
  description: 'Air-conditioning repair, cleaning, maintenance and component replacement services for residential and commercial customers across Qatar.',
  serviceType: ['AC Repair', 'AC Cleaning', 'AC Maintenance', 'AC Gas Filling', 'Capacitor Replacement', 'Compressor Replacement', 'AC Duct Servicing', 'Split AC Servicing', 'Window AC Servicing'],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const savedLocale = (await cookies()).get('googtrans')?.value;
  const language = savedLocale?.endsWith('/en') ? 'en' : 'ar';
  return <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema).replace(/</g, '\\u003c') }} /><Header /><main>{children}</main><Footer /><FloatingActions /></body></html>;
}
