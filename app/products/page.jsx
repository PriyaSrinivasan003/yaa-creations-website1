import Link from 'next/link';
import Counters from '@/components/Counters';

export const metadata = {
  title: "Our products | Yaa Creations",
  description: "DocMotez, Doc DentQ, YaaConnect, TurfyLock and Aarudam AI.",
};

export default function ProductsPage() {
  return (
    <>
      <main id="main">
        <section className="wrap page-hero">
          <p className="eyebrow">Our products</p>
          <h1>Five products, one <span className="accent">team.</span></h1>
          <nav className="chips" aria-label="Products">
            <a href="#docmotez">DocMotez</a>
            <a href="#docdentq">Doc DentQ</a>
            <a href="#yaaconnect">YaaConnect</a>
            <a href="#turfylock">TurfyLock</a>
            <a href="#aarudam">Aarudam AI</a>
          </nav>
        </section>
        <section className="section product-row" id="docmotez" aria-labelledby="docmotez-title">
          <div className="wrap split">
            <div className="prose">
              <p className="eyebrow">Healthcare</p>
              <h2 id="docmotez-title">DocMotez</h2>
              <p className="role">Your trusted clinical partner</p>
              <p>A digital healthcare platform connecting patients, doctors and pharmacies.</p>
              <ul className="ticks">
                <li>AI-assisted appointment scheduling and reminders</li>
                <li>Video consultations and e-prescriptions</li>
                <li>Patient records, pharmacy management and billing</li>
                <li>Separate apps for doctors and patients on Android and iOS</li>
              </ul>
              <a className="btn btn-solid" href="https://www.docmotez.com/" target="_blank" rel="noopener">Visit DocMotez</a>
            </div>
            <figure className="slot handset">
              <span className="ph">Placeholder: DocMotez screenshot</span>
            </figure>
          </div>
        </section>
        <section className="section product-row alt" id="docdentq" aria-labelledby="docdentq-title">
          <div className="wrap split">
            <div className="prose">
              <p className="eyebrow">Dental</p>
              <h2 id="docdentq-title">Doc DentQ</h2>
              <p className="role">Your dental clinic on your phone</p>
              <p>A clinic management app for dentists, receptionists, nurses and pharmacists.</p>
              <ul className="ticks">
                <li>Appointments and patient and family records</li>
                <li>X-ray uploads and treatment progress</li>
                <li>Video consultations, prescriptions and pharmacy</li>
                <li>Billing, payment tracking and role-based access</li>
              </ul>
              <a className="btn btn-solid" href="https://play.google.com/store/apps/details?id=com.docdentq" target="_blank" rel="noopener">View on Google Play</a>
            </div>
            <figure className="shot screen-shot">
              <img src="/products/docdentq.jpg" width="1920" height="912" loading="lazy"
                alt="Doc DentQ appointments screen showing the clinical schedule" />
            </figure>
          </div>
        </section>
        <section className="section product-row" id="yaaconnect" aria-labelledby="yaaconnect-title">
          <div className="wrap split">
            <div className="prose">
              <p className="eyebrow">HR</p>
              <h2 id="yaaconnect-title">YaaConnect</h2>
              <p className="role">Where AI meets HR</p>
              <p>An HR management system for startups, small businesses and enterprises.</p>
              <ul className="ticks">
                <li>Face liveness and geo-fenced attendance</li>
                <li>Recruitment and onboarding</li>
                <li>Payroll linked to attendance</li>
                <li>Leave, performance, compliance, reports and an HR Copilot</li>
              </ul>
              <a className="btn btn-solid" href="https://yaaconnect.com/" target="_blank" rel="noopener">Visit YaaConnect</a>
            </div>
            <figure className="shot">
              <img src="/products/yaaconnect.png" width="953" height="784" loading="lazy"
                alt="YaaConnect on a phone, a laptop and a tablet, showing the dashboard, salary slips and attendance reports" />
            </figure>
          </div>
        </section>
        <section className="section product-row alt" id="turfylock" aria-labelledby="turfylock-title">
          <div className="wrap split">
            <div className="prose">
              <p className="eyebrow">Sports</p>
              <h2 id="turfylock-title">TurfyLock</h2>
              <p className="role">Find your turf, lock your slot</p>
              <p>A sports venue booking platform for players and turf owners.</p>
              <ul className="ticks">
                <li>Live slot availability and instant booking</li>
                <li>UPI and card payments, part or full</li>
                <li>QR code check-in and tournaments</li>
                <li>Free joining for venue partners</li>
              </ul>
              <a className="btn btn-solid" href="https://turfylock.com/" target="_blank" rel="noopener">Visit TurfyLock</a>
            </div>
            <figure className="slot handset">
              <span className="ph">Placeholder: TurfyLock screenshot</span>
            </figure>
          </div>
        </section>
        <section className="section product-row" id="aarudam" aria-labelledby="aarudam-title">
          <div className="wrap split">
            <div className="prose">
              <p className="eyebrow">Lifestyle</p>
              <h2 id="aarudam-title">Aarudam AI</h2>
              <p className="role">Ancient astrology meets AI</p>
              <p>A lifestyle app offering personalised astrology and numerology guidance.</p>
              <ul className="ticks">
                <li>Birth charts and horoscope reports</li>
                <li>Daily guidance</li>
                <li>Insights on relationships, career and personal growth</li>
              </ul>
              <a className="btn btn-solid" href="https://aarudamai.com/" target="_blank" rel="noopener">Visit Aarudam AI</a>
            </div>
            <figure className="phones">
              <img src="/products/aarudam-chart.jpg" width="600" height="1308" loading="lazy"
                alt="Aarudam AI birth chart screen in the South Indian style" />
              <img src="/products/aarudam-match.jpg" width="600" height="1364" loading="lazy"
                alt="Aarudam AI compatibility screen with a Guna Milan score" />
            </figure>
          </div>
        </section>
        <section className="section cta-band">
          <div className="wrap">
            <h2>What should we build for you?</h2>
            <Link className="btn btn-solid" href="/contact">Book a Demo</Link>
          </div>
        </section>
      </main>
      <Counters />
    </>
  );
}
