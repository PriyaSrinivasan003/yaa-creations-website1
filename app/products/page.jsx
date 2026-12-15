import Link from 'next/link';
import Counters from '@/components/Counters';
import ProductShowcase from '@/components/ProductShowcase';

export const metadata = {
  alternates: { canonical: '/products' },
  title: "Our products | Yaa Creations",
  description: "DocMotez, Doc DentQ, YaaConnect, TurfyLock and Aarudam AI.",
};

export default function ProductsPage() {
  return (
    <>
      <main id="main">
        <ProductShowcase />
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
