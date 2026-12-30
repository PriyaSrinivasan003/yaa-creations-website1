import Link from 'next/link';

export const metadata = {
  alternates: { canonical: '/terms-and-conditions' },
  title: "Terms and Conditions | Yaa Creations",
  description: "The terms that apply to the Yaa Creations website and services.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="wrap page-hero">
        <p className="eyebrow">Legal</p>
        <h1>Terms and Conditions</h1>
      </section>
      <section className="wrap legal">
        <div className="legal-body">
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using the website yaacreations.com or engaging Yaa Creations for any software development services, you agree to be bound by these Terms and Conditions (“Terms”). These Terms apply to all visitors, clients, and users of our website and services. If you do not agree with any part of these Terms, you must not use our website or services.</p>
          <h2>2. About Yaa Creations</h2>
          <p>Yaa Creations is a custom software development company registered in Rasipuram, Tamil Nadu, India. We specialize in custom software development, mobile app development, web application development, UI/UX design, AI/ML development, staff augmentation, and maintenance & support services for clients in India, Singapore, and Canada.</p>
          <h2>3. Services</h2>
          <h3>3.1 Scope of Services</h3>
          <p>Yaa Creations provides technology services including but not limited to:</p>
          <ul>
            <li>Custom Software Development</li>
            <li>Mobile App Development (iOS & Android)</li>
            <li>Web Application Development</li>
            <li>UI/UX Design</li>
            <li>AI / ML Development Services</li>
            <li>Staff Augmentation</li>
            <li>Software Maintenance & Support</li>
          </ul>
          <h3>3.2 Service Agreements</h3>
          <p>All service engagements are governed by a separate written agreement, Statement of Work (SOW), or Service Level Agreement (SLA) signed between Yaa Creations and the client. In the event of any conflict between these Terms and a signed agreement, the signed agreement shall prevail.</p>
          <h3>3.3 Project Deliverables</h3>
          <p>Yaa Creations will use commercially reasonable efforts to deliver services as agreed. Timelines are estimates and may be subject to change due to scope changes, client delays, or unforeseen technical challenges. Significant changes in scope must be agreed upon in writing and may affect timelines and pricing.</p>
          <h2>4. Website Use</h2>
          <h3>4.1 Permitted Use</h3>
          <p>You may use our website for lawful purposes only. You agree not to:</p>
          <ul>
            <li>Transmit any harmful, offensive, or illegal content</li>
            <li>Attempt to gain unauthorized access to any part of our website or systems</li>
            <li>Disrupt or interfere with the website’s functionality or security</li>
            <li>Use automated tools to scrape or extract data from our website without written consent</li>
            <li>Impersonate Yaa Creations or any employee or representative</li>
          </ul>
          <h3>4.2 Account Responsibility</h3>
          <p>If you are provided with login credentials to access client portals or project management tools, you are responsible for maintaining the confidentiality of those credentials and for all activities conducted under your account.</p>
          <h2>5. Intellectual Property</h2>
          <h3>5.1 Our Intellectual Property</h3>
          <p>All content on this website — including but not limited to text, graphics, logos, images, product names, and software — is the exclusive property of Yaa Creations or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our prior written consent.</p>
          <h3>5.2 Client-Owned Deliverables</h3>
          <p>Upon full payment of all applicable fees, the client will own the intellectual property rights to the custom software deliverables developed specifically for them, as outlined in the project agreement. Any pre-existing or third-party components, open-source libraries, or Yaa Creations’ proprietary tools used in the project will remain the property of their respective owners.</p>
          <h3>5.3 Portfolio Rights</h3>
          <p>Yaa Creations reserves the right to reference the client’s name and project type in our portfolio, case studies, or marketing materials unless the client explicitly requests otherwise in writing.</p>
          <h2>6. Payments & Billing</h2>
          <p>Payment terms, rates, and billing schedules are defined in each project’s service agreement. General conditions include:</p>
          <ul>
            <li>Invoices are due within the timeframe specified in the project agreement (typically 15–30 days)</li>
            <li>Late payments may attract interest charges as specified in the agreement</li>
            <li>Yaa Creations reserves the right to pause or suspend work on overdue accounts</li>
            <li>All fees are exclusive of applicable taxes (GST/HST/GST-Singapore) unless stated otherwise</li>
          </ul>
          <h2>7. Confidentiality</h2>
          <p>Both parties agree to keep confidential all proprietary and sensitive business information shared during the course of the engagement. Confidentiality obligations will be governed by the Non-Disclosure Agreement (NDA) or confidentiality clause in the project agreement. This obligation survives the termination of the service relationship.</p>
          <h2>8. Warranties & Disclaimer</h2>
          <h3>8.1 Service Warranty</h3>
          <p>Yaa Creations warrants that services will be performed in a professional and workmanlike manner consistent with industry standards. We provide a defect correction warranty period as specified in each service agreement.</p>
          <h3>8.2 Website Disclaimer</h3>
          <p>The website and its content are provided on an ‘as is’ and ‘as available’ basis without any warranties of any kind, either express or implied. We do not warrant that the website will be uninterrupted, error-free, or free of viruses or other harmful components.</p>
          <h2>9. Limitation of Liability</h2>
          <p>To the fullest extent permitted by law, Yaa Creations shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to the use of our website or services. Our total liability for any claim arising from a service agreement shall not exceed the total fees paid by the client in the three (3) months preceding the claim.</p>
          <h2>10. Indemnification</h2>
          <p>You agree to indemnify, defend, and hold harmless Yaa Creations and its directors, employees, and agents from any claims, damages, liabilities, costs, or expenses (including legal fees) arising from: (a) your use of the website; (b) your violation of these Terms; or (c) your infringement of any third-party rights.</p>
          <h2>11. Termination</h2>
          <h3>11.1 By Client</h3>
          <p>Clients may terminate a service engagement in accordance with the termination provisions in the project agreement. Fees for work completed to the date of termination remain payable.</p>
          <h3>11.2 By Yaa Creations</h3>
          <p>Yaa Creations may suspend or terminate services with written notice if: (a) the client breaches these Terms or the project agreement and fails to remedy the breach within 14 days; (b) the client becomes insolvent; or (c) circumstances arise beyond our reasonable control that prevent service delivery.</p>
          <h2>12. Force Majeure</h2>
          <p>Yaa Creations shall not be liable for delays or failure to perform obligations due to causes beyond our reasonable control, including but not limited to acts of God, natural disasters, internet outages, power failures, government actions, pandemics, or cyberattacks. We will notify affected clients promptly and make reasonable efforts to resume normal operations.</p>
          <h2>13. Governing Law & Dispute Resolution</h2>
          <p>These Terms are governed by and construed in accordance with the laws of India. Any disputes arising from these Terms or services rendered shall first be attempted to be resolved through good-faith negotiation. If unresolved within 30 days, disputes shall be subject to arbitration or the exclusive jurisdiction of the courts in Tamil Nadu, India.</p>
          <h2>14. Changes to These Terms</h2>
          <p>We reserve the right to modify these Terms at any time. Updated Terms will be posted on this page with a revised ‘Last Updated’ date. Continued use of our website or services after the changes take effect constitutes your acceptance of the revised Terms.</p>
          <h2>15. Severability</h2>
          <p>If any provision of these Terms is found to be invalid or unenforceable by a court of competent jurisdiction, that provision will be modified to the minimum extent necessary to make it enforceable, and the remaining provisions will continue in full force and effect.</p>
          <h2>16. Entire Agreement</h2>
          <p>These Terms, together with any signed project agreements, SOWs, and NDAs, constitute the entire agreement between you and Yaa Creations regarding the use of our website and services, and supersede all prior agreements and understandings.</p>
          <h2>17. Contact Us</h2>
          <p>For any questions or concerns regarding these Terms and Conditions, please contact us:</p>
          <address>
            <strong>Yaa Creations</strong>
            <br />Website: <a href="https://www.yaacreations.com">www.yaacreations.com</a>
            <br />Email: <a href="mailto:info@yaacreations.com">info@yaacreations.com</a>
            <br />Phone: <a href="tel:+919080185828">+91-9080185828</a>
            <br />Location: Rasipuram, Tamil Nadu, India
          </address>
          <h2>Credits</h2>
          <p>The 3D head on our home page is based on “Infinite, 3D Head Scan” by Lee Perry-Smith (<a href="https://www.triplegangers.com" target="_blank" rel="noopener">triplegangers.com</a>), used under a <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">Creative Commons Attribution 3.0 licence</a>. The model was compressed for this website.</p>
        </div>
        <nav className="legal-links" aria-label="Legal pages">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms and Conditions</Link>
        </nav>
      </section>
    </main>
  );
}
