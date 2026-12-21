import LifeGallery from '@/components/LifeGallery';
import LifeFolder from '@/components/LifeFolder';

export const metadata = {
  alternates: { canonical: '/life' },
  title: 'Life at Yaa | Yaa Creations',
  description: 'Work hard. Celebrate harder. Festivals, launches and outings at Yaa Creations in Rasipuram.',
};

export default function LifePage() {
  return (
    <main id="main" className="life">
      <LifeGallery />
      <LifeFolder />
    </main>
  );
}
