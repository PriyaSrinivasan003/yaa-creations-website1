import ContactChat from '@/components/ContactChat';

export const metadata = {
  title: "Contact | Yaa Creations",
  description: "Tell us what to build. Chat with Yaa Creations, WhatsApp +91 90801 85828 or write to info@yaacreations.com.",
};

const REACH = [
  ['Email', 'info@yaacreations.com', 'mailto:info@yaacreations.com', <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.500 7l8.500 6 8.500-6" /></>],
  ['Call', '+91 90801 85828', 'tel:+919080185828', <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />, true],
  ['Careers', 'hr@yaacreations.com', 'mailto:hr@yaacreations.com', <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" /></>],
];

const STEPS = [
  ['You tell us', 'Answer four short questions about what you want to build.'],
  ['We reply', 'The team gets back to you on WhatsApp or email.'],
  ['We plan together', 'We discuss your needs and suggest the right next step, such as a demo or a proposal.'],
];

export default function ContactPage() {
  return (
    <>
      <main id="main" className="contact-page light">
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
            {' '}
            <a className="reach-item tone-job" href="mailto:hr@yaacreations.com">
              <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 8h18v12H3zM9 8V4h6v4M3 13h18" /></svg></i>
              <span>
                <span>Careers</span>
                <strong>hr@yaacreations.com</strong>
              </span>
            </a>
          </aside>
        </section>
        <section className="wrap next-steps" aria-labelledby="steps-title">
          <h2 id="steps-title" className="eyebrow">What happens next</h2>
          <ol>
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="mono" aria-hidden="true">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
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
