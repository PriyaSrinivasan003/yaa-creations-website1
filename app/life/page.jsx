import MemoryWall from '@/components/MemoryWall';

export const metadata = {
  title: 'Life at Yaa | Yaa Creations',
  description: 'Work hard. Celebrate harder.',
};

export default function LifePage() {
  return (
    <main id="main">
      <section className="wrap page-hero">
        <p className="eyebrow">Life at Yaa</p>
        <h1>Work hard. Celebrate <span className="accent">harder.</span></h1>
      </section>
      <MemoryWall />
    </main>
  );
}
