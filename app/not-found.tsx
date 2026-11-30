import Link from 'next/link';
import { ArrowLeft, Snowflake } from 'lucide-react';

export default function NotFound() {
  return <section className="not-found"><span className="not-found-icon"><Snowflake/></span><span className="eyebrow">404 · Page not found</span><h1>This page isn’t in the service area.</h1><p>Try our service directory or contact Qatar A/C Repair Service directly.</p><div className="contact-actions"><Link className="button button-primary" href="/services">Explore services</Link><Link className="button button-outline" href="/"><ArrowLeft size={16}/> Back home</Link></div></section>;
}
