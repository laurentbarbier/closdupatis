import { Star, Users } from 'lucide-react';

const AIRBNB_URL = 'https://www.airbnb.fr/rooms/1625316181577908591';

const featuredReviews = [
  {
    summary: 'Lilia remercie les hôtes pour leur accueil chaleureux, leur souplesse au départ et ce séjour qui lui a permis de découvrir les Alpes Mancelles.',
    author: 'Lilia',
    date: 'Octobre 2026',
  },
  {
    summary: 'En famille, Jessika a apprécié le confort de la maison, sa décoration soignée, le calme et la disponibilité des hôtes.',
    author: 'Jessika',
    date: 'Août 2026',
  },
  {
    summary: 'Jade recommande la maison pour explorer les Alpes Mancelles et se retrouver en famille ou entre amis dans un lieu calme.',
    author: 'Jade',
    date: 'Août 2026',
  },
  {
    summary: 'Bruno souligne la propreté, les équipements, la terrasse et le calme de la maison, appréciés même pendant la canicule.',
    author: 'Bruno',
    date: 'Août 2026',
  },
  {
    summary: 'Marie-Hélène a aimé l’accueil des hôtes, la maison propre et bien équipée, ainsi que les loisirs sur place, dont les jeux et le hamac.',
    author: 'Marie-Hélène',
    date: 'Août 2026',
  },
];

const aspectRatings = [
  'Évaluation globale',
  'Propreté',
  'Précision',
  'Arrivée',
  'Communication',
  'Emplacement',
  'Qualité-prix',
];

export function ReviewHighlight() {
  return (
    <section className="bg-amber-50 px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl border border-amber-200 bg-white p-8 text-center shadow-sm md:p-10">
          <div className="flex items-center justify-center gap-2">
            <Users size={18} className="text-amber-600" />
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
              Avis voyageurs sur Airbnb
            </p>
          </div>
          <div className="mt-4 flex items-center justify-center gap-1 text-amber-500" aria-label="Avis 5 étoiles">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} size={20} fill="currentColor" />
            ))}
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">Note moyenne 5,0/5</p>
          <p className="mt-1 text-sm text-gray-600">
            Tous les voyageurs nous notent 5,0 sur l&apos;ensemble des critères Airbnb.
          </p>
          <p className="mt-2 text-xs text-gray-500">Résumés des 5 avis les plus récents · 10 avis au total</p>

          <div className="mt-5 rounded-2xl border border-amber-100 bg-amber-50/50 p-4">
            <div className="grid grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
              {aspectRatings.map((aspect) => (
                <div key={aspect} className="rounded-xl bg-white p-3 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{aspect}</p>
                  <p className="mt-1 text-lg font-bold text-gray-900">5,0</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 text-left md:grid-cols-2">
            {featuredReviews.map((review) => (
              <article
                key={review.author}
                className="rounded-2xl border border-amber-100 bg-amber-50/40 p-5 text-base font-medium leading-relaxed text-gray-800 md:text-lg"
              >
                <p>{review.summary}</p>
                <footer className="mt-4 flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-amber-800">— {review.author}</span>
                  <span className="text-xs text-gray-500">{review.date}</span>
                </footer>
              </article>
            ))}
          </div>
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block font-semibold text-amber-800 underline underline-offset-4 hover:text-amber-900"
          >
            Lire tous les avis sur Airbnb
          </a>
        </div>
      </div>
    </section>
  );
}
