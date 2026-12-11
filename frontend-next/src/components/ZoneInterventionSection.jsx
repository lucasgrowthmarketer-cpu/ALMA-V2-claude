import React from 'react';
import Link from 'next/link';

// Bloc « Notre Zone d'Intervention » (repris de la page À propos), partagé avec
// /services et /ernault-services. withMap ajoute la carte du réseau Arcane Group
// (même rendu que sur /arcane-group).
// Zone validée : PACA et Languedoc / Occitanie, France entière sur demande
// (docs/projet-claude/01). Départements ALMA d'après la carte Arcane.
const VILLES = [
  { slug: 'marseille', nom: 'Marseille' },
  { slug: 'aix-en-provence', nom: 'Aix-en-Provence' },
  { slug: 'toulon', nom: 'Toulon' },
  { slug: 'nice', nom: 'Nice' },
  { slug: 'avignon', nom: 'Avignon' },
  { slug: 'nimes', nom: 'Nîmes' },
  { slug: 'montpellier', nom: 'Montpellier' },
];

const ZoneInterventionSection = ({ withMap = false }) => (
  <section id="zone-intervention" className="py-16 bg-gray-50 scroll-mt-24">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Zone d'Intervention</h2>
        <p className="text-lg text-gray-700 mb-8">
          Basés à Marseille, nous intervenons en Provence-Alpes-Côte d'Azur et en Languedoc (Occitanie) :
          Bouches-du-Rhône, Var, Vaucluse, Alpes-Maritimes, Alpes-de-Haute-Provence, Hautes-Alpes, Gard, Hérault et
          Corse. France entière sur demande, avec le réseau Arcane Group et les techniciens d'Ernault Services.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {VILLES.map((v) => (
            <Link
              key={v.slug}
              href={'/machines-outils/' + v.slug}
              className="px-4 py-2 bg-white border border-[#ef6110] rounded-full text-gray-900 font-medium"
            >
              {v.nom}
            </Link>
          ))}
        </div>
        {withMap && (
          <div className="mt-12">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200">
              <img
                src="/images/arcane-map-france.webp"
                alt="Carte des partenaires Arcane Group en France, avec la zone couverte par ALMA Machines-Outils"
                className="w-full h-auto"
                width={1800}
                height={1471}
                loading="lazy"
              />
            </div>
            <p className="text-sm text-gray-600 mt-4">
              Chaque membre d'Arcane Group couvre ses départements. ALMA Machines-Outils : 04, 05, 06, 13, 30, 34, 83,
              84 et Corse.{' '}
              <Link href="/arcane-group" className="text-[#ef6110] hover:underline">Découvrir le réseau</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  </section>
);

export default ZoneInterventionSection;
