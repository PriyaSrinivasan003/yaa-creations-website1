import ContactChat from '@/components/ContactChat';

export const metadata = {
  alternates: { canonical: '/contact' },
  title: "Contact | Yaa Creations",
  description: "Tell us what to build. Chat with Yaa Creations, WhatsApp +91 90801 85828 or write to info@yaacreations.com.",
};

const REACH = [
  ['Email', 'info@yaacreations.com', 'mailto:info@yaacreations.com', <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.500 7l8.500 6 8.500-6" /></>],
  ['Call', '+91 90801 85828', 'tel:+919080185828', <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />, true],
];

const FLAGS = {
  in: (
    <svg viewBox="0 0 30 20"><rect width="30" height="7" fill="#ff9933" /><rect y="7" width="30" height="6" fill="#fff" /><rect y="13" width="30" height="7" fill="#138808" /><circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth=".7" /><circle cx="15" cy="10" r=".5" fill="#000080" /></svg>
  ),
  ca: (
    <svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff" /><rect width="7.500" height="20" fill="#d52b1e" /><rect x="22.500" width="7.500" height="20" fill="#d52b1e" /><path d="M15 3.500l1.400 2.600 1.600-.7-.6 4.200 2-1.800.6 1.400 1.400-.4-1.200 3.400.9.700-3.700 1.900.2 1.500-2.600-.4V17h-.8v-2.500l-2.600.4.200-1.500-3.700-1.900.9-.7-1.200-3.400 1.400.4.600-1.400 2 1.800-.6-4.200 1.600.7z" fill="#d52b1e" /></svg>
  ),
  sg: (
    <svg viewBox="0 0 30 20"><rect width="30" height="10" fill="#ef3340" /><rect y="10" width="30" height="10" fill="#fff" /><circle cx="7" cy="5" r="3" fill="#fff" /><circle cx="8.300" cy="5" r="3" fill="#ef3340" /><g fill="#fff"><circle cx="10.500" cy="2.700" r=".55" /><circle cx="12.600" cy="4.200" r=".55" /><circle cx="11.800" cy="6.600" r=".55" /><circle cx="9.200" cy="6.600" r=".55" /><circle cx="8.400" cy="4.200" r=".55" /></g></svg>
  ),
};

const OFFICES = [
  ['in', 'India', 'Registered Office', 'No.108 Marutham Paradise Apartment, Urapakkam, Chennai – 603210.'],
  ['in', 'India', 'Development Center', '3rd Floor, Kendy Plaza, TVS Street, V.Nagar, Rasipuram, Namakkal – 637 408', '+91 90801 85828', 'tel:+919080185828'],
  ['ca', 'Canada', 'Sales', '', '+1 (819) 678-3604', 'tel:+18196783604', 'sales@yaacreations.com'],
  ['sg', 'Singapore', 'Sales', '', '+65 9380 1745', 'tel:+6593801745', 'sales@yaacreations.com'],
];

const STEPS = [
  ['You tell us', 'Answer four short questions about what you want to build.'],
  ['We reply', 'The team gets back to you on WhatsApp or email.'],
  ['We plan together', 'We discuss your needs and suggest the right next step, such as a demo or a proposal.'],
];

export default function ContactPage() {
  return (
    <>
      <main id="main" className="contact-page">
        <div className="contact-top graph">
        <section className="wrap contact-hero">
          <div>
            <p className="eyebrow">Contact</p>
            <h1>What should we build for <span className="accent">you?</span></h1>
            <p className="lede">Answer four short questions, or reach us directly. We are in Rasipuram, Tamil Nadu.</p>
          </div>
          {/* A message leaving Rasipuram */}
          <svg className="flight" viewBox="0 0 420 240" aria-hidden="true">
            <circle className="sun" cx="318" cy="78" r="54" />
            <path className="trail" d="M44 198C92 74 196 232 244 132S330 40 372 54" />
            <circle className="pulse" cx="44" cy="198" r="8" />
            <circle className="from" cx="44" cy="198" r="8" />
            <text x="62" y="214">Rasipuram</text>
            <g className="plane">
              <path d="M-26 -17L28 0L-26 17L-14 0Z" />
              <path className="fold" d="M-14 0H28" />
            </g>
          </svg>
        </section>
        </div>
        <section className="wrap contact-layout" aria-label="Get in touch">
          <ContactChat />
          <aside className="reach">
            <a className="whatsapp" href="https://wa.me/919080185828" target="_blank" rel="noopener">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.600-1.700A13 13 0 1 0 16 3zm0 23.700c-2 0-3.900-.500-5.500-1.500l-.400-.200-3.900 1 1-3.800-.300-.400A10.700 10.700 0 1 1 16 26.700zm5.900-8c-.300-.200-1.900-.900-2.200-1s-.500-.200-.700.200l-1 1.200c-.200.200-.400.200-.700.100a8.800 8.800 0 0 1-4.400-3.900c-.300-.600.300-.500.9-1.700.100-.200 0-.400 0-.600l-1-2.400c-.300-.600-.500-.500-.700-.500h-.600a1.200 1.200 0 0 0-.900.4 3.600 3.600 0 0 0-1.100 2.700c0 1.600 1.200 3.100 1.300 3.300.2.200 2.300 3.500 5.600 4.900 2.100.9 2.900 1 3.9.8.6-.1 1.9-.8 2.200-1.500s.300-1.400.2-1.500l-.800-.5z" />
              </svg>
              <span>
                <strong>Chat on WhatsApp</strong>
                <span className="mono">+91 90801 85828</span>
              </span>
            </a>
            {' '}
            <a className="reach-item tone-mail" href="mailto:info@yaacreations.com">
              <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 6h18v12H3zM3 7l9 7 9-7" /></svg></i>
              <span>
                <span>Email</span>
                <strong>info@yaacreations.com</strong>
              </span>
            </a>
            {' '}
            <a className="reach-item tone-call" href="tel:+919080185828">
              <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg></i>
              <span>
                <span>Call</span>
                <strong className="mono">+91 90801 85828</strong>
              </span>
            </a>
          </aside>
        </section>
        <section className="wrap next-steps" aria-labelledby="steps-title">
          <h2 id="steps-title" className="eyebrow">What happens next</h2>
          <ol className="rule-grid">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="mono" aria-hidden="true">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="wrap offices" aria-labelledby="offices-title">
          <p className="eyebrow">Our offices</p>
          <h2 id="offices-title">Rasipuram to the world.</h2>
          <ul className="office-grid rule-grid">
            {OFFICES.map(([code, country, role, addr, phone, tel, mail]) => (
              <li key={country + role} className="office">
                <span className="flag" role="img" aria-label={`Flag of ${country}`}>{FLAGS[code]}</span>
                <h3>{country}</h3>
                <p className="office-role mono">{role}</p>
                {addr && <p>{addr}</p>}
                {phone && <p><a className="mono" href={tel}>{phone}</a></p>}
                {mail && <p><a href={`mailto:${mail}`}>{mail}</a></p>}
              </li>
            ))}
          </ul>
        </section>
        <section className="wrap map-block" aria-labelledby="map-title">
          <div className="map-head">
            <div>
              <p className="eyebrow">Where we are</p>
              <h2 id="map-title">Rasipuram, Tamil Nadu</h2>
              <p>3rd Floor, Kendy Plaza, TVS Street, V.Nagar, Namakkal – 637 408</p>
            </div>
            <a className="btn btn-line" href="https://www.google.com/maps/search/?api=1&query=Kendy+Plaza%2C+TVS+Street%2C+V.Nagar%2C+Rasipuram%2C+Namakkal+637408" target="_blank" rel="noopener">Open in Google Maps</a>
          </div>
          <iframe title="Map of Rasipuram, Tamil Nadu" src="https://maps.google.com/maps?q=Kendy+Plaza,+TVS+Street,+V.Nagar,+Rasipuram,+Namakkal+637408&z=15&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <p>3rd Floor, Kendy Plaza, TVS Street, V.Nagar, Rasipuram, Namakkal – 637 408</p>
        </section>
      </main>
    </>
  );
}
