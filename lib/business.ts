export const BUSINESS = {
  name: 'Qatar A/C Repair Service',
  phone: '+974 5547 4323',
  phoneHref: 'tel:+97455474323',
  whatsapp: '97455474323',
  email: 'info@acrepair-maintenance.com',
  hours: '24 hours a day, 7 days a week',
  coverage: 'All over Qatar',
  tagline: 'Keeping Qatar Cool, 24 Hours a Day.',
} as const;

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  headline: string;
  description: string;
  cardDescription: string;
  problems: string[];
  includes: string[];
  benefits: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  faqs: { question: string; answer: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: 'ac-repair', title: 'AC Repair in Qatar', shortTitle: 'AC Repair', headline: 'AC repair across Qatar, any time of day',
    description: 'When an air conditioner stops cooling, makes an unusual sound, or will not switch on, our team can help assess the issue and arrange a repair visit. Qatar A/C Repair Service supports residential and commercial customers across Qatar, 24 hours a day, 7 days a week.',
    cardDescription: 'Troubleshooting and repair support for air-conditioning problems in homes and businesses.',
    problems: ['AC is not cooling as expected', 'The unit will not start or stops unexpectedly', 'Unusual noises or water around an indoor unit'],
    includes: ['Discussing the reported symptoms', 'Inspecting the relevant AC system components', 'Explaining the service work needed before proceeding'],
    benefits: ['A clear way to request help at any hour', 'Support for split, window and duct AC systems', 'Residential and commercial service coverage across Qatar'],
    image: '/manus-storage/public/async-images/kvkXDauGFwx1nuHAf1wCkw/image-3.webp', imageAlt: 'HVAC technician diagnosing a wall-mounted split AC unit', whatsappMessage: 'Hello, I need AC repair service. Please contact me.',
    faqs: [{ question: 'What should I include in an AC repair request?', answer: 'Share the AC type, what the unit is doing, your area in Qatar, and how best to reach you. The team will respond to arrange service.' }, { question: 'Can I request AC repair at any time?', answer: 'The service is available 24 hours a day, 7 days a week. Contact the team by phone or WhatsApp.' }],
  },
  {
    slug: 'ac-cleaning', title: 'AC Cleaning in Qatar', shortTitle: 'AC Cleaning', headline: 'AC cleaning for split and window systems',
    description: 'Dust and buildup can collect in air-conditioning filters and accessible components. Request AC cleaning for a home, apartment, or commercial space anywhere in Qatar. Contact the team to describe your system and arrange a service visit.',
    cardDescription: 'Cleaning support for air-conditioning units to help keep their accessible parts in good order.',
    problems: ['Visible dust on filters or vents', 'Reduced airflow from an indoor unit', 'A unit that needs routine cleaning attention'],
    includes: ['Reviewing the AC type and cleaning request', 'Cleaning service for the relevant system components', 'Discussing any other issues noticed during the visit'],
    benefits: ['Support for residential and commercial units', 'Service for split, window and duct AC systems', 'A simple phone or WhatsApp enquiry'],
    image: '/manus-storage/public/async-images/kvkXDauGFwx1nuHAf1wCkw/image-2.webp', imageAlt: 'Technician cleaning a split air-conditioning unit', whatsappMessage: 'Hello, I would like to book AC cleaning service.',
    faqs: [{ question: 'Can I request cleaning for several AC units?', answer: 'Yes. Include the number of units and AC types in your enquiry so the team can discuss the request.' }, { question: 'Do you clean split and window ACs?', answer: 'The company services split and window systems. Contact the team with the unit type and area to request cleaning.' }],
  },
  {
    slug: 'ac-maintenance', title: 'AC Maintenance in Qatar', shortTitle: 'AC Maintenance', headline: 'AC maintenance for homes and businesses',
    description: 'Planned maintenance gives you a chance to have an AC system checked and serviced. Qatar A/C Repair Service handles residential and commercial maintenance requests across Qatar for split, window, and duct systems.',
    cardDescription: 'Maintenance visits for split, window and duct AC systems throughout Qatar.',
    problems: ['An AC system is due for a service check', 'Cooling or airflow has changed over time', 'You want to discuss ongoing care for several units'],
    includes: ['Discussing the AC system and maintenance request', 'Checking relevant system components', 'Explaining any recommended follow-up work'],
    benefits: ['Service for multiple AC system types', 'Available to residential and commercial customers', 'Contact support available 24/7'],
    image: '/manus-storage/public/async-images/kvkXDauGFwx1nuHAf1wCkw/image-1.webp', imageAlt: 'Professional HVAC technician servicing an indoor AC system', whatsappMessage: 'Hello, I need AC maintenance service. Please contact me.',
    faqs: [{ question: 'Which AC systems can you maintain?', answer: 'The team services split, window, and duct AC systems across Qatar.' }, { question: 'How do I arrange maintenance?', answer: 'Call or WhatsApp the team, or send a service request with your AC type and preferred appointment details.' }],
  },
  {
    slug: 'ac-gas-filling', title: 'AC Gas Filling in Qatar', shortTitle: 'AC Gas Filling', headline: 'AC gas filling service across Qatar',
    description: 'If your AC is not cooling well, contact a technician to assess the cause. When gas filling is appropriate, the team can discuss the service for your system. Share the AC type and symptoms when making an enquiry.',
    cardDescription: 'Request an assessment and AC gas filling service where appropriate for your system.',
    problems: ['Cooling performance has changed', 'The system may need a refrigerant-related inspection', 'You want to ask about AC gas filling'],
    includes: ['Discussing the reported cooling issue', 'Assessing the system before determining service needs', 'Explaining the relevant service work'],
    benefits: ['A qualified enquiry path without guessing the cause', 'Service for residential and commercial customers', 'Phone and WhatsApp support around the clock'],
    image: '/manus-storage/public/async-images/kvkXDauGFwx1nuHAf1wCkw/image-3.webp', imageAlt: 'Technician checking an air-conditioning system with diagnostic equipment', whatsappMessage: 'Hello, I need AC gas filling service.',
    faqs: [{ question: 'Can I request AC gas filling directly?', answer: 'Yes. Contact the team to describe the unit and issue. The system can be assessed and the appropriate service discussed.' }, { question: 'Should I mention my AC type?', answer: 'Yes. Include whether the system is split, window, duct, or another type so your enquiry has useful context.' }],
  },
  {
    slug: 'capacitor-replacement', title: 'AC Capacitor Replacement in Qatar', shortTitle: 'Capacitor Replacement', headline: 'AC capacitor replacement service',
    description: 'A faulty capacitor can be one possible cause when an AC component will not start or run correctly. Contact the team to describe the symptoms and request an assessment before any replacement is carried out.',
    cardDescription: 'Assessment and replacement support for AC capacitor issues.',
    problems: ['An AC unit or component struggles to start', 'The system stops or operates inconsistently', 'A capacitor fault has been suspected'],
    includes: ['Discussing the symptoms and AC system type', 'Assessing the relevant component', 'Explaining whether capacitor replacement is appropriate'],
    benefits: ['Component-specific service enquiry', 'Support for residential and commercial systems', 'Qatar-wide coverage and 24/7 contact'],
    image: '/manus-storage/public/async-images/kvkXDauGFwx1nuHAf1wCkw/image-3.webp', imageAlt: 'HVAC technician using diagnostic tools during an AC repair', whatsappMessage: 'Hello, I need help with AC capacitor replacement. Please contact me.',
    faqs: [{ question: 'How can I tell if an AC capacitor needs replacement?', answer: 'Symptoms can have more than one cause. Contact the team with what the unit is doing and request an assessment.' }, { question: 'Do you replace capacitors for different AC types?', answer: 'Contact the team with the AC type and location to discuss your replacement request.' }],
  },
  {
    slug: 'compressor-replacement', title: 'AC Compressor Replacement in Qatar', shortTitle: 'Compressor Replacement', headline: 'Compressor assessment and replacement support',
    description: 'Compressor symptoms can overlap with other AC problems, so the system should be assessed before deciding on replacement. Share the unit type, the issue, and your location to request service across Qatar.',
    cardDescription: 'Discuss compressor problems and request an assessment for your AC system.',
    problems: ['The AC is not cooling or has stopped running', 'An outdoor unit is behaving unusually', 'A compressor problem has been suspected'],
    includes: ['Reviewing the AC system and reported symptoms', 'Assessing the compressor and related components', 'Discussing the appropriate service options'],
    benefits: ['Assessment before component replacement', 'Support for homes and commercial premises', 'Contact the company 24 hours a day, 7 days a week'],
    image: '/manus-storage/public/async-images/kvkXDauGFwx1nuHAf1wCkw/image-5.webp', imageAlt: 'Technician inspecting an outdoor AC compressor assembly', whatsappMessage: 'Hello, I need assistance with my AC compressor.',
    faqs: [{ question: 'Does every AC cooling problem mean the compressor needs replacement?', answer: 'No. Different issues can cause similar symptoms. The system should be assessed before deciding on a repair or replacement.' }, { question: 'How do I request compressor service?', answer: 'Call or WhatsApp the team and share the AC type, symptoms, and your area in Qatar.' }],
  },
  {
    slug: 'duct-ac-servicing', title: 'Duct AC Servicing in Qatar', shortTitle: 'Duct AC Servicing', headline: 'Duct AC servicing for Qatar properties',
    description: 'Ducted air-conditioning systems serve multiple rooms through connected ductwork. Request servicing, maintenance, or troubleshooting for a duct AC system at a home or commercial property across Qatar.',
    cardDescription: 'Servicing, maintenance and troubleshooting for ducted air-conditioning systems.',
    problems: ['Uneven airflow from ducted AC outlets', 'A duct system needs maintenance attention', 'Cooling or operation has changed across rooms'],
    includes: ['Reviewing the system and areas of concern', 'Servicing relevant AC and duct components', 'Discussing any troubleshooting or follow-up needs'],
    benefits: ['Duct AC support for residential and commercial settings', 'Coverage across Qatar', '24/7 phone and WhatsApp enquiries'],
    image: '/manus-storage/public/async-images/kvkXDauGFwx1nuHAf1wCkw/image-4.webp', imageAlt: 'Technician inspecting commercial AC ductwork', whatsappMessage: 'Hello, I need duct AC servicing. Please contact me.',
    faqs: [{ question: 'Do you service duct AC systems?', answer: 'Yes. Duct AC servicing and maintenance are among the listed services.' }, { question: 'What should I tell you about my duct AC?', answer: 'Describe the system, which rooms or vents are affected, your property type, and the area in Qatar.' }],
  },
  {
    slug: 'split-ac-servicing', title: 'Split AC Servicing in Qatar', shortTitle: 'Split AC Servicing', headline: 'Split AC repair, cleaning and maintenance',
    description: 'Split air-conditioning systems are common in homes and workplaces. The team provides repair, cleaning, maintenance, and troubleshooting support for split AC units across Qatar.',
    cardDescription: 'Repair, cleaning, maintenance and troubleshooting for split AC units.',
    problems: ['An indoor split unit is not cooling as expected', 'A wall-mounted unit needs cleaning or maintenance', 'You want help with a split AC component'],
    includes: ['Discussing your split AC concern', 'Inspecting relevant indoor and outdoor unit components', 'Providing the requested repair, cleaning or maintenance service'],
    benefits: ['One point of contact for common split AC services', 'Residential and commercial support', 'Service available 24/7 across Qatar'],
    image: '/manus-storage/public/async-images/kvkXDauGFwx1nuHAf1wCkw/image-1.webp', imageAlt: 'Wall-mounted split AC unit being professionally serviced', whatsappMessage: 'Hello, I need split AC servicing. Please contact me.',
    faqs: [{ question: 'What split AC services are available?', answer: 'The listed services include repair, cleaning, maintenance, gas filling, and component replacement.' }, { question: 'Can I request service for several split units?', answer: 'Yes. Include the unit count and your property details in your request.' }],
  },
  {
    slug: 'window-ac-servicing', title: 'Window AC Servicing in Qatar', shortTitle: 'Window AC Servicing', headline: 'Window AC repair and servicing across Qatar',
    description: 'Request repair, cleaning, maintenance, and component replacement for window AC units. The company supports residential and commercial customers across Qatar, with phone and WhatsApp contact available at any time.',
    cardDescription: 'Cleaning, repair, maintenance and component support for window AC units.',
    problems: ['A window AC is not cooling as expected', 'The unit needs a cleaning or maintenance visit', 'A component or operating issue needs attention'],
    includes: ['Reviewing the window AC symptoms', 'Assessing relevant unit components', 'Discussing the requested repair, cleaning or maintenance'],
    benefits: ['Support for window AC units across Qatar', 'Residential and commercial enquiries welcome', '24/7 contact by call or WhatsApp'],
    image: '/manus-storage/public/async-images/kvkXDauGFwx1nuHAf1wCkw/image-2.webp', imageAlt: 'Air-conditioning technician cleaning a window AC unit', whatsappMessage: 'Hello, I need window AC servicing. Please contact me.',
    faqs: [{ question: 'Do you repair window AC units?', answer: 'Yes. Window AC servicing, repair, cleaning, maintenance and component replacement are offered.' }, { question: 'How do I request a window AC visit?', answer: 'Call, WhatsApp or use the service request form. Include your area and a description of the issue.' }],
  },
];

export const FAQS = [
  { question: 'Do you provide AC repair 24/7?', answer: 'Yes. Qatar A/C Repair Service is available 24 hours a day, 7 days a week. Call or WhatsApp +974 5547 4323.' },
  { question: 'Do you cover all areas of Qatar?', answer: 'The stated service coverage is all over Qatar. Contact the team with your area when requesting service.' },
  { question: 'Do you service split AC systems?', answer: 'Yes. Split AC repair, cleaning, maintenance and troubleshooting are listed services.' },
  { question: 'Do you repair window AC units?', answer: 'Yes. The company provides window AC servicing, including repair, cleaning, maintenance and component replacement.' },
  { question: 'Do you provide duct AC servicing?', answer: 'Yes. Duct AC servicing, maintenance and troubleshooting are available.' },
  { question: 'Do you offer AC gas filling?', answer: 'Yes. Contact the team to discuss your system and request AC gas filling service.' },
  { question: 'Can you replace AC capacitors?', answer: 'Capacitor replacement is listed as a service. The system should be assessed to determine the appropriate work.' },
  { question: 'Do you provide compressor replacement?', answer: 'Yes. Contact the team about compressor replacement; the AC system should be assessed before replacement is determined.' },
  { question: 'Can I book AC cleaning?', answer: 'Yes. Request cleaning by phone, WhatsApp or the online service request form.' },
  { question: 'How can I request an AC technician?', answer: 'Call +974 5547 4323, send a WhatsApp message, or complete the service request form. Online requests are not confirmed until the company responds.' },
  { question: 'How can I contact you through WhatsApp?', answer: 'Use the WhatsApp buttons on the website or message +974 5547 4323.' },
];

export const generalWhatsappMessage = 'Hello, I need AC repair or maintenance service in Qatar. Please assist me.';
export function whatsappUrl(message = generalWhatsappMessage) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}
