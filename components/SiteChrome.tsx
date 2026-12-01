'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AirVent, ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { BUSINESS, generalWhatsappMessage, whatsappUrl } from '@/lib/business';

export function BrandMark() {
  return <Link href="/" className="brand" aria-label="Qatar A/C Repair Service home"><img className="brand-logo" src="/images/qatarac/logo.jpeg" alt="" /><span><strong>QATAR A/C</strong><small>REPAIR SERVICE</small></span></Link>;
}

export function AnnouncementBar() {
  return <div className="announcement"><span className="status-dot" /> <span>24/7 AC Repair Service Across Qatar — Call Us Anytime!</span><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></div>;
}

const ar: Record<string, string> = {
  'Open 24 hours — 7 days a week':'مفتوح ٢٤ ساعة، طوال أيام الأسبوع',
  'Professional AC Repair & Maintenance':'إصلاح وصيانة المكيفات باحترافية',
  'in Qatar':'في قطر',
  'Expert air-conditioning repair, cleaning, maintenance, and gas filling services. We service split, window, and duct AC systems across Qatar. Contact our team anytime for professional assistance.':'خدمات احترافية لإصلاح المكيفات وتنظيفها وصيانتها وتعبئتها بالغاز. نخدم أنظمة السبليت والشباك والدكت في جميع أنحاء قطر. تواصل مع فريقنا في أي وقت.',
  'Service coverage':'نطاق الخدمة',
  'Residential & commercial · All over Qatar':'للمنازل والمنشآت · جميع أنحاء قطر',
  'Explore services':'استكشف الخدمات',
  'How can we help?':'كيف يمكننا مساعدتك؟',
  'Our Professional AC Services':'خدماتنا الاحترافية للمكيفات',
  'Tell us what your system needs. We support homes and businesses across Qatar.':'أخبرنا بما يحتاجه المكيف. نخدم المنازل والمنشآت في جميع أنحاء قطر.',
  'View all services':'عرض جميع الخدمات',
  'AVAILABLE ANYTIME':'متاحون في أي وقت',
  '24 hours · 7 days':'٢٤ ساعة · ٧ أيام',
  'Service made straightforward':'خدمة واضحة وبسيطة',
  'Your Trusted AC Service Team in Qatar':'فريقك الموثوق لخدمات المكيفات في قطر',
  'One contact for air-conditioning repair, cleaning and maintenance across residential and commercial spaces.':'جهة واحدة لإصلاح المكيفات وتنظيفها وصيانتها للمنازل والمنشآت.',
  'Available 24 hours, 7 days a week':'متاحون ٢٤ ساعة طوال أيام الأسبوع',
  'Residential and commercial AC services':'خدمات للمنازل والمنشآت',
  'Split, window, and duct AC systems':'مكيفات سبليت وشباك ودكت',
  'Repair, cleaning, and maintenance':'إصلاح وتنظيف وصيانة',
  'Service coverage across Qatar':'نخدم جميع أنحاء قطر',
  'Direct phone and WhatsApp support':'تواصل مباشر عبر الهاتف وواتساب',
  'Systems we service':'أنظمة المكيفات التي نخدمها',
  'Support for the AC you have':'نخدم نوع المكيف لديك',
  'Tell us the system type and what it is doing when you get in touch.':'أخبرنا بنوع المكيف والمشكلة عند التواصل معنا.',
  'We’re here when you need us':'نحن هنا عندما تحتاج إلينا',
  'AC Not Working? We’re Available 24/7!':'المكيف لا يعمل؟ نحن متاحون على مدار الساعة',
  'Don’t let an AC problem disrupt your comfort. Contact Qatar A/C Repair Service anytime for assistance.':'لا تدع أعطال المكيف تزعج راحتك. تواصل مع خدمة قطر لإصلاح المكيفات في أي وقت.',
  'Simple next steps':'خطوات بسيطة',
  'How It Works':'كيف تعمل الخدمة',
  'From first contact to a service visit, here is the usual path.':'من أول تواصل حتى الزيارة، إليك الخطوات المعتادة.',
  'Contact Us':'تواصل معنا',
  'Tell Us About Your AC Problem':'أخبرنا بمشكلة المكيف',
  'Arrange a Service Visit':'رتب موعد الخدمة',
  'Get Your AC Serviced':'احصل على خدمة المكيف',
  'Call or message our team, or send a service request.':'اتصل بفريقنا أو أرسل رسالة أو طلب خدمة.',
  'Share the AC type, symptoms, and your area.':'اذكر نوع المكيف والأعراض ومنطقتك.',
  'Our team will respond to discuss and arrange service.':'سيرد فريقنا لمناقشة الخدمة وترتيبها.',
  'A service visit takes place once arrangements are confirmed.':'تتم الزيارة بعد تأكيد الموعد.',
  'Service area':'مناطق الخدمة',
  'AC Repair & Maintenance Across Qatar':'إصلاح وصيانة المكيفات في جميع أنحاء قطر',
  'Our team provides AC repair and maintenance services across Qatar. Share your area when you call, WhatsApp, or submit a service request.':'يقدم فريقنا خدمات إصلاح وصيانة المكيفات في جميع أنحاء قطر. اذكر منطقتك عند الاتصال أو إرسال طلب الخدمة.',
  'Contact our team':'تواصل مع فريقنا',
  'Questions & answers':'الأسئلة والأجوبة',
  'Good to know before you call':'معلومات مفيدة قبل الاتصال',
  'Still unsure which service fits? Get in touch and tell us what the AC is doing.':'لست متأكدًا من الخدمة المناسبة؟ تواصل معنا واشرح المشكلة.',
  'Visit all FAQs':'عرض جميع الأسئلة',
  'Need AC Repair Today?':'هل تحتاج إلى إصلاح المكيف اليوم؟',
  'Contact our team anytime. We’re available 24/7 across Qatar.':'تواصل مع فريقنا في أي وقت. نحن متاحون على مدار الساعة في قطر.',
  'Home':'الرئيسية',
  'About Us':'من نحن',
  'Our Services':'خدماتنا',
  'AC Repair':'إصلاح المكيفات',
  'AC Maintenance':'صيانة المكيفات',
  'Book a Service':'احجز خدمة',
  'Call Now':'اتصل الآن',
  'WhatsApp Us':'راسلنا عبر واتساب',
  'Learn more':'اعرف المزيد',
  'WhatsApp enquiry':'استفسار عبر واتساب',
  'Keeping Qatar Cool, 24 Hours a Day. AC repair, cleaning and maintenance support across Qatar.':'نحافظ على انتعاش قطر طوال اليوم. إصلاح المكيفات وتنظيفها وصيانتها في جميع أنحاء قطر.',
  'Open 24 hours · 7 days a week':'مفتوح ٢٤ ساعة · ٧ أيام أسبوعيًا',
  'Explore':'استكشف',
  'FAQs':'الأسئلة الشائعة',
  'Contact':'التواصل',
  'WhatsApp our team':'راسل فريقنا عبر واتساب',
  'Service coverage:':'نطاق الخدمة:',
  'Residential & commercial AC services across Qatar':'خدمات مكيفات للمنازل والمنشآت في جميع أنحاء قطر',
  'Frequently asked questions':'الأسئلة الشائعة',
  'AC Service Questions, Answered':'إجابات عن أسئلة خدمات المكيفات',
  'Information about our services and the easiest ways to contact the team.':'معلومات عن خدماتنا وأسهل طرق التواصل مع الفريق.',
  'Need a hand?':'هل تحتاج إلى مساعدة؟',
  'Get in touch any time.':'تواصل معنا في أي وقت.',
  'Our team is available 24 hours a day, 7 days a week across Qatar.':'فريقنا متاح ٢٤ ساعة يوميًا طوال الأسبوع في قطر.',
  'Request a service':'اطلب خدمة',
  'Talk to our team':'تحدث مع فريقنا',
  'Contact Qatar A/C Repair Service':'تواصل مع خدمة قطر لإصلاح المكيفات',
  'Call, WhatsApp or send a message. Service enquiries are welcome any time, across Qatar.':'اتصل أو راسلنا عبر واتساب أو أرسل رسالة. نستقبل طلبات الخدمة في أي وقت ومن جميع أنحاء قطر.',
  'Contact details':'بيانات التواصل',
  'We’re available 24/7':'متاحون على مدار الساعة',
  'Tell us your area and what your AC needs. We serve residential and commercial customers across Qatar.':'أخبرنا بمنطقتك وما يحتاجه المكيف. نخدم المنازل والمنشآت في جميع أنحاء قطر.',
  'Call our team':'اتصل بفريقنا',
  'Send a WhatsApp enquiry':'أرسل استفسارك عبر واتساب',
  'Send us an email':'أرسل لنا بريدًا إلكترونيًا',
  'AVAILABILITY':'أوقات التوفر',
  'SERVICE COVERAGE':'نطاق الخدمة',
  'All over Qatar':'جميع أنحاء قطر',
  'PHONE':'الهاتف',
  'WHATSAPP':'واتساب',
  'EMAIL':'البريد الإلكتروني',
  'Service request · Qatar-wide':'طلب خدمة · جميع أنحاء قطر',
  'Request a Service Visit':'اطلب زيارة خدمة',
  'Let us know what is happening with your AC and a preferred time. Our team will respond to discuss arrangements.':'أخبرنا بما يحدث للمكيف والوقت المناسب لك. سيتواصل فريقنا لمناقشة الترتيبات.',
  'Before you begin':'قبل البدء',
  'A few details help us understand your request.':'بعض التفاصيل تساعدنا على فهم طلبك.',
  'Have your AC type, location and a brief description of the issue handy.':'جهز نوع المكيف وموقعك ووصفًا مختصرًا للمشكلة.',
  'Important':'مهم',
  'Submitting this form does not confirm an appointment. The company must respond to confirm any service visit.':'إرسال هذا النموذج لا يؤكد الموعد. يجب أن تتواصل الشركة لتأكيد الزيارة.',
  'Demo storage':'تخزين تجريبي',
  'Enquiries are stored locally in this browser for demonstration and are not shared with the company.':'تُحفظ الاستفسارات في هذا المتصفح لأغراض العرض فقط ولا تُرسل إلى الشركة.',
  'Service request':'طلب خدمة',
  'Tell us what your AC needs':'أخبرنا بما يحتاجه المكيف',
  'Share a few details and our team can follow up with you.':'شارك بعض التفاصيل وسيتواصل معك فريقنا.',
  'Customer name *':'اسم العميل *',
  'Your name':'اسمك',
  'Phone number *':'رقم الهاتف *',
  'WhatsApp number':'رقم واتساب',
  '(optional)':'(اختياري)',
  'If different from phone':'إذا كان مختلفًا عن الهاتف',
  'Email':'البريد الإلكتروني',
  'AC service *':'خدمة المكيف *',
  'Select a service':'اختر الخدمة',
  'AC type *':'نوع المكيف *',
  'Select AC type':'اختر نوع المكيف',
  'Split':'سبليت',
  'Window':'شباك',
  'Duct':'دكت',
  'Other':'أخرى',
  'Number of AC units *':'عدد وحدات التكييف *',
  'Area in Qatar *':'المنطقة في قطر *',
  'Your area':'منطقتك',
  'Preferred appointment date *':'التاريخ المفضل للموعد *',
  'Preferred time *':'الوقت المفضل *',
  'Select a preferred time':'اختر الوقت المناسب',
  'Morning':'صباحًا',
  'Afternoon':'بعد الظهر',
  'Evening':'مساءً',
  'Any time — please discuss':'أي وقت — يرجى التنسيق',
  'Building or villa information':'معلومات المبنى أو الفيلا',
  'Building, villa or access details':'اسم المبنى أو الفيلا أو تفاصيل الدخول',
  'Describe the problem *':'اشرح المشكلة *',
  'What is the AC doing? When did you notice it?':'ما المشكلة في المكيف؟ ومتى بدأت؟',
  'Additional notes':'ملاحظات إضافية',
  'Anything else we should know':'أي تفاصيل أخرى',
  'Send service request':'أرسل طلب الخدمة',
  'Prefer to speak now?':'هل تفضل التحدث الآن؟',
  'Online requests are not confirmed appointments until the company responds. This demo stores enquiries only in this browser on this device.':'لا يتأكد الموعد حتى ترد الشركة. هذا العرض يحفظ الطلبات في هذا المتصفح والجهاز فقط.',
  'Your browser will open WhatsApp with your message prepared. No email is sent by this demo form.':'سيفتح المتصفح واتساب مع رسالة جاهزة. لا يرسل هذا النموذج التجريبي بريدًا إلكترونيًا.',
  'Your browser could not save the demo request. Please contact us by phone or WhatsApp.':'تعذر حفظ الطلب التجريبي في المتصفح. يرجى التواصل هاتفيًا أو عبر واتساب.',
  'Continue on WhatsApp':'تابع عبر واتساب',
  'Send another request':'أرسل طلبًا آخر',
  'Thank you. Your request is saved in this demo.':'شكرًا لك. تم حفظ طلبك في هذا العرض.',
  'This is not a confirmed appointment. The company must respond to confirm a visit. For a direct conversation, continue on WhatsApp.':'هذا ليس موعدًا مؤكدًا. يجب أن ترد الشركة لتأكيد الزيارة. للتواصل مباشرة، تابع عبر واتساب.',
  'Your message has been prepared in WhatsApp. Send it there to contact the team.':'تم تجهيز رسالتك في واتساب. أرسلها للتواصل مع الفريق.',
  'Write another message':'اكتب رسالة أخرى',
  'Your name *':'اسمك *',
  'Message *':'الرسالة *',
  'How can our team help?':'كيف يمكن لفريقنا مساعدتك؟',
  'AC Repair in Qatar':'إصلاح المكيفات في قطر',
  'AC Cleaning':'تنظيف المكيفات','AC Cleaning in Qatar':'تنظيف المكيفات في قطر','AC Maintenance in Qatar':'صيانة المكيفات في قطر',
  'AC Gas Filling':'تعبئة غاز المكيف','AC Gas Filling in Qatar':'تعبئة غاز المكيف في قطر',
  'AC Component Repair':'إصلاح مكونات المكيف','AC Component Repair in Qatar':'إصلاح مكونات المكيف في قطر',
  'Outdoor AC Unit Maintenance':'صيانة وحدة المكيف الخارجية','Outdoor AC Unit Maintenance in Qatar':'صيانة وحدة المكيف الخارجية في قطر',
  'AC Installation':'تركيب المكيفات','New AC Installation':'تركيب مكيف جديد','New AC Installation in Qatar':'تركيب مكيف جديد في قطر',
  'AC Unit Cleaning':'تنظيف وحدة المكيف','AC Unit Cleaning in Qatar':'تنظيف وحدة المكيف في قطر',
  'Choose language':'اختر اللغة','Main navigation':'القائمة الرئيسية',
  'العربية':'العربية','English':'English'
};
const originals = new WeakMap<Text, string>();
const originalAttributes = new WeakMap<Element, Record<string, string>>();
function applyAttributes(locale: string) {
  document.querySelectorAll<HTMLElement>('[placeholder], [aria-label]').forEach((element) => {
    const saved = originalAttributes.get(element) ?? {};
    for (const name of ['placeholder', 'aria-label']) {
      const current = element.getAttribute(name);
      if (current && saved[name] === undefined) saved[name] = current;
      const source = saved[name];
      if (source) element.setAttribute(name, locale === 'ar' ? (ar[source] ?? source) : source);
    }
    originalAttributes.set(element, saved);
  });
}
function applyLocale(locale: string) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const text = node as Text;
    const source = originals.get(text) ?? text.data;
    originals.set(text, source);
    const trimmed = source.trim();
    const translated = locale === 'ar' ? ar[trimmed] : undefined;
    if (translated && text.data !== source.replace(trimmed, translated)) text.data = source.replace(trimmed, translated);
    if (locale === 'en' && text.data !== source) text.data = source;
  }
  applyAttributes(locale);
}
export function LanguageSwitcher() {
  const [locale, setLocale] = useState('ar');
  useEffect(() => {
    const saved = localStorage.getItem('qatarac-language') || 'ar';
    setLocale(saved);
    document.documentElement.lang = saved; document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr';
    applyLocale(saved);
    const observer = new MutationObserver(() => applyLocale(localStorage.getItem('qatarac-language') || 'ar'));
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, []);
  return <div className="language-switcher" aria-label="Language"><select aria-label="Choose language" value={locale} onChange={(event) => { const lang = event.target.value; setLocale(lang); localStorage.setItem('qatarac-language', lang); document.cookie = `qatarac_locale=${lang};path=/;max-age=31536000;SameSite=Lax`; document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; applyLocale(lang); window.location.reload(); }}><option value="ar">العربية</option><option value="en">English</option></select></div>;}

export function Header() {
  const [open, setOpen] = useState(false);
  return <><AnnouncementBar /><header className="site-header"><div className="container nav-inner"><BrandMark /><LanguageSwitcher /><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button><nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation"><Link onClick={() => setOpen(false)} href="/">Home</Link><Link onClick={() => setOpen(false)} href="/about">About Us</Link><Link onClick={() => setOpen(false)} href="/services">Our Services</Link><Link onClick={() => setOpen(false)} href="/services/ac-repair">AC Repair</Link><Link onClick={() => setOpen(false)} href="/services/ac-maintenance">AC Maintenance</Link><Link onClick={() => setOpen(false)} href="/contact">Contact Us</Link><Link onClick={() => setOpen(false)} className="button button-primary nav-cta" href="/book-service">Book a Service <ArrowUpRight size={16} /></Link></nav></div></header></>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-grid"><div><BrandMark /><p className="footer-copy">Keeping Qatar Cool, 24 Hours a Day. AC repair, cleaning and maintenance support across Qatar.</p><span className="footer-open"><span className="status-dot" /> Open 24 hours · 7 days a week</span></div><div><h3>Explore</h3><Link href="/services">Our Services</Link><Link href="/about">About Us</Link><Link href="/faq">FAQs</Link><Link href="/contact">Contact Us</Link></div><div><h3>Contact</h3><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a><a href={whatsappUrl()}>WhatsApp our team</a><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a><span>Service coverage: {BUSINESS.coverage}</span></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Qatar A/C Repair Service</span><span>Residential & commercial AC services across Qatar</span></div></footer>;
}

export function ContactActions({ message = generalWhatsappMessage, compact = false }: { message?: string; compact?: boolean }) {
  return <div className={`contact-actions ${compact ? 'actions-compact' : ''}`}><a className="button button-primary" href={BUSINESS.phoneHref}><Phone size={17} /> Call Now</a><a className="button button-whatsapp" href={whatsappUrl(message)} target="_blank" rel="noreferrer">WhatsApp Us <ArrowUpRight size={16} /></a></div>;
}

export function FloatingActions() {
  return <><a className="floating-wa" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><span className="wa-glyph">W</span></a><div className="mobile-action-bar"><a href={BUSINESS.phoneHref}><Phone size={17} /> CALL</a><a href={whatsappUrl()} target="_blank" rel="noreferrer"><span className="wa-glyph">W</span> WHATSAPP</a><Link href="/book-service"><ArrowUpRight size={17} /> BOOK SERVICE</Link></div></>;
}

export function ServiceCard({ title, description, href, image, imageAlt, message }: { title: string; description: string; href: string; image: string; imageAlt: string; message: string }) {
  return <article className="service-card"><Link href={href} className="service-image" aria-label={`Learn about ${title}`}><img src={image} alt={imageAlt} loading="lazy" /><span className="image-arrow"><ArrowUpRight size={19} /></span></Link><div className="service-card-content"><Link href={href} className="service-title">{title}</Link><p>{description}</p><div className="card-links"><Link href={href}>Learn more <ArrowUpRight size={14} /></Link><a href={whatsappUrl(message)} target="_blank" rel="noreferrer">WhatsApp enquiry</a></div></div></article>;
}
