import type { Metadata } from 'next';
import { ServiceRequestForm } from '@/components/Forms';

export const metadata: Metadata = { title: 'Request AC Service in Qatar', description: 'Send an AC repair or maintenance request to Qatar A/C Repair Service. Online requests are not confirmed appointments until the company responds.' };

export default function BookServicePage() {
  return <><section className="page-hero booking-hero"><div className="container"><span className="eyebrow">Service request · Qatar-wide</span><h1>Request a Service Visit</h1><p>Let us know what is happening with your AC and a preferred time. Our team will respond to discuss arrangements.</p></div></section><section className="section"><div className="container form-page-layout"><div className="form-aside"><span className="eyebrow">Before you begin</span><h2>A few details help us understand your request.</h2><p>Have your AC type, location and a brief description of the issue handy.</p><div className="aside-note"><strong>Important</strong><p>Submitting this form does not confirm an appointment. The company must respond to confirm any service visit.</p></div><div className="aside-note"><strong>Demo storage</strong><p>Enquiries are stored locally in this browser for demonstration and are not shared with the company.</p></div></div><ServiceRequestForm/></div></section></>;
}
