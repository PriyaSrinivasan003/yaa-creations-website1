import Counters from '@/components/Counters';
import TechList from '@/components/TechList';

export const metadata = {
  title: "Careers | Yaa Creations",
  description: "Do big-city work, close to home.",
};

export default function CareersPage() {
  return (
    <>
      <main id="main">
        <section className="wrap page-hero">
          <p className="eyebrow">Careers</p>
          <h1>Do big-city work, close to <span className="accent">home.</span></h1>
          <p className="lede">We study new technology every day, discuss it as a team and build with it.</p>
          <a className="btn btn-solid" href="mailto:hr@yaacreations.com">Write to hr@yaacreations.com</a>
        </section>
        <section className="section light" aria-labelledby="stack-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Technology</p>
              <h2 id="stack-title">What you could work with</h2>
            </header>
            <TechList />
          </div>
        </section>
      </main>
      <Counters />
    </>
  );
}
