import Link from 'next/link';

export const metadata = {
  alternates: { canonical: '/privacy-policy' },
  title: "Privacy Policy | Yaa Creations",
  description: "How Yaa Creations collects, uses and protects your information.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="wrap page-hero">
        <p className="eyebrow">Legal</p>
        <h1>Privacy Policy</h1>
      </section>
      <section className="wrap legal">
        <div className="legal-body">
          <h2>1. Introduction</h2>
          <p>Welcome to Yaa Creations (“we,” “us,” or “our”). We are a custom software development company headquartered in Rasipuram, Tamil Nadu, India, serving clients across India, Singapore, and Canada. We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website yaacreations.com and engage our services.</p>
          <p>Please read this policy carefully. If you disagree with its terms, please discontinue use of our website.</p>
          <h2>2. Information We Collect</h2>
          <h3>2.1 Information You Provide Directly</h3>
          <p>We collect personal information that you voluntarily provide to us when you:</p>
          <ul>
            <li>Fill out our contact form or request a demo</li>
            <li>Send us an email at info@yaacreations.com or hr@yaacreations.com</li>
            <li>Engage us for software development services or staffing</li>
            <li>Subscribe to our blog or newsletters</li>
            <li>This information may include your name, email address, phone number, company name, job title, and project requirements.</li>
          </ul>
          <h3>2.2 Information Collected Automatically</h3>
          <p>When you visit our website, we may automatically collect certain technical data, including:</p>
          <ul>
            <li>IP address and browser type</li>
            <li>Pages visited, time spent, and referring URLs</li>
            <li>Device type and operating system</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>
          <h3>2.3 Information from Third Parties</h3>
          <p>We may receive information about you from third-party platforms such as LinkedIn, Facebook, or Instagram if you interact with us through those channels.</p>
          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and provide the requested services</li>
            <li>Process and manage software development projects and contracts</li>
            <li>Send administrative communications such as confirmations and invoices</li>
            <li>Send marketing and promotional content (only with your consent)</li>
            <li>Improve our website, services, and user experience</li>
            <li>Comply with legal obligations and enforce our agreements</li>
            <li>Conduct HR recruitment and hiring processes</li>
          </ul>
          <h2>4. Sharing Your Information</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your data only in the following limited circumstances:</p>
          <ul>
            <li>With trusted service providers (e.g., cloud hosting, email delivery) who assist us in operating our business — bound by confidentiality agreements</li>
            <li>With clients and partners only to the extent required to deliver contracted services</li>
            <li>With legal or regulatory authorities when required by applicable law</li>
            <li>In connection with a merger, acquisition, or sale of business assets, where users will be notified</li>
          </ul>
          <h2>5. Cookies & Tracking Technologies</h2>
          <p>Our website uses cookies to enhance your browsing experience. These include:</p>
          <ul>
            <li>Essential Cookies: Required for the website to function properly</li>
            <li>Analytics Cookies: Help us understand how visitors interact with our site (e.g., Google Analytics)</li>
            <li>Marketing Cookies: Used to deliver relevant advertisements (where applicable)</li>
            <li>You may disable cookies through your browser settings. Note that some features of the website may not function properly if cookies are disabled.</li>
          </ul>
          <h2>6. Data Retention</h2>
          <p>We retain your personal data only for as long as necessary to fulfill the purposes outlined in this policy, or as required by applicable law. Project and business records may be retained for up to 7 years for legal and accounting purposes. You may request deletion of your data at any time (see Section 8).</p>
          <h2>7. Data Security</h2>
          <p>We implement industry-standard security measures to protect your personal information, including:</p>
          <ul>
            <li>Secure HTTPS connections across our website</li>
            <li>Restricted access controls for staff handling personal data</li>
            <li>Encrypted data storage on secure cloud platforms (AWS, Azure, Google Cloud)</li>
            <li>Regular security assessments and vulnerability testing</li>
            <li>While we take all reasonable precautions, no method of transmission over the internet is 100% secure. We encourage you to use caution when sharing sensitive information online.</li>
          </ul>
          <h2>8. Your Rights</h2>
          <p>Depending on your location, you may have the following rights regarding your personal data:</p>
          <ul>
            <li>Access: Request a copy of the personal data we hold about you</li>
            <li>Correction: Request correction of inaccurate or incomplete data</li>
            <li>Deletion: Request erasure of your personal data (‘right to be forgotten’)</li>
            <li>Objection: Object to processing of your data for marketing purposes</li>
            <li>Data Portability: Request transfer of your data in a machine-readable format</li>
            <li>To exercise any of these rights, please contact us at info@yaacreations.com. We will respond within 30 days.</li>
          </ul>
          <h2>9. International Data Transfers</h2>
          <p>As we serve clients in India, Singapore, and Canada, your data may be transferred and processed across borders. We ensure that such transfers comply with applicable data protection laws and that appropriate safeguards are in place.</p>
          <h2>10. Children’s Privacy</h2>
          <p>Our website and services are not directed to individuals under the age of 18. We do not knowingly collect personal data from minors. If you believe we have inadvertently collected such data, please contact us immediately for removal.</p>
          <h2>11. Third-Party Links</h2>
          <p>Our website may contain links to third-party websites such as our product pages (yaaconnect.com, docmotez.com) or social media profiles. We are not responsible for the privacy practices of those websites and encourage you to review their respective policies.</p>
          <h2>12. Changes to This Policy</h2>
          <p>We reserve the right to update this Privacy Policy at any time. We will notify you of significant changes by updating the ‘Last Updated’ date at the top of this page. We encourage you to review this policy periodically.</p>
          <h2>13. Contact Us</h2>
          <p>If you have any questions, concerns, or requests regarding this Privacy Policy, please reach out to us:</p>
          <address>
            <strong>Yaa Creations</strong>
            <br />Location: Rasipuram, Tamil Nadu, India
            <br />Website: <a href="https://www.yaacreations.com">www.yaacreations.com</a>
            <br />Email: <a href="mailto:info@yaacreations.com">info@yaacreations.com</a>
            <br />Phone: <a href="tel:+919080185828">+91-9080185828</a>
          </address>
        </div>
        <nav className="legal-links" aria-label="Legal pages">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms and Conditions</Link>
        </nav>
      </section>
    </main>
  );
}
