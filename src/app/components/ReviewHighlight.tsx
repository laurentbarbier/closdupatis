import { Star, Users } from 'lucide-react';

const AIRBNB_URL = 'https://www.airbnb.fr/rooms/1625316181577908591';

const featuredReviews = [
  {
    text: 'Un grand merci Claude et Marie Renée pour votre accueil chaleureux et votre gentillesse !\nNous avons passé un excellent séjour dans votre gîte, idéalement situé pour découvrir les Alpes Mancelles.\nMerci également pour votre flexibilité concernant notre départ.\nNous repartons avec de très bons souvenirs !\nÀ très bientôt 😊',
    author: 'Lilia',
    date: '11 octobre 2026',
  },
  {
    text: 'Nous avons passé un très agréable séjour en famille chez Claude et Marie Renée. La maison est très confortable, agréable et décorée avec soin. Calme et nature dans cet environnement nous ont permis de nous ressourcer! Claude et Marie Renée sont des hôtes charmants et disponibles. Nous recommandons fortement!!!',
    author: 'Jessika',
    date: '26 août 2026',
  },
  {
    text: 'Excellente maison pour venir découvrir les Alpes Mancelles. Clos des Marie René sont des hôtes très accueillants. Le lieu est calme et paisible, idéal pour se retrouver en famille et en amis. Adresse à retenir.',
    author: 'Jade',
    date: '20 août 2026',
  },
  {
    text: 'Tres bon sejour dans cette maison tres agreable pendant cette canicule! Maison tres bien equipee, terrasse agreable, tres propre et quel calme! Bref, des vacances reposantes dans une propriete impeccable! Les proprietaires sont tres acceuillants!  A recommander\nBruno et laure',
    author: 'Bruno',
    date: '16 août 2026',
  },
  {
    text: "Claude et Marie Renée sont tous simplement adorables : un accueil chaleureux, une maison propre soignée bien équipée et des loisirs en plus (jeux, hamac...). Le cadre est merveilleux car on n'a pas de voisins à moins de 300m (mais très beaux villages à côté à moins de 10min). Un petit coin de paradis tout était parfait. À ne pas manquer !😄",
    author: 'Marie-Hélène',
    date: '7 août 2026',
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
          <p className="mt-2 text-xs text-gray-500">Les 5 avis les plus récents · 10 avis au total</p>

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
              <blockquote
                key={review.author}
                className="rounded-2xl border border-amber-100 bg-amber-50/40 p-5 text-base font-medium leading-relaxed text-gray-800 md:text-lg"
              >
                <p className="whitespace-pre-line">{review.text}</p>
                <footer className="mt-4 flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-amber-800">— {review.author}</span>
                  <span className="text-xs text-gray-500">{review.date}</span>
                </footer>
              </blockquote>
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
