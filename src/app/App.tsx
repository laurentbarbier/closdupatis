import { Hero } from './components/Hero';
import { ReviewHighlight } from './components/ReviewHighlight';
import { Features } from './components/Features';
import { Gallery } from './components/Gallery';
import { Amenities } from './components/Amenities';
import { Activities } from './components/Activities';
import { Location } from './components/Location';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <section aria-label="Actualités du Patis" className="bg-emerald-950 px-4 py-6 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-xl font-semibold text-amber-200 sm:text-2xl">Joyeux Noël et belles fêtes !</p>
          <p className="mt-2 text-sm leading-relaxed sm:text-base">
            Merci pour cette belle année de lancement en 2026. La saison reprendra le 15 mars 2027.
          </p>
          <p className="mt-1 text-sm leading-relaxed text-emerald-100 sm:text-base">
            Le Patis sera bientôt officiellement inscrit auprès de l’Office de tourisme.
          </p>
        </div>
      </section>
      <Hero />
      <ReviewHighlight />
      <Features />
      <Gallery />
      <Amenities />
      <Activities />
      <Location />
      <Contact />
      <Footer />
    </div>
  );
}
