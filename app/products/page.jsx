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
      </main>
      <Counters />
    </>
  );
}
