import React from 'react';
import Link from 'next/link';
import { filArianeJsonLd } from '@/content/seo/site';

// Fil d'Ariane visible + balisage BreadcrumbList (cahier SEO, lot 0, point 7).
// items : [{ nom, href }], du plus général au plus précis ; « Accueil » est ajouté automatiquement.
// visible={false} : balisage seul, pour les pages qui affichent déjà leur propre fil d'Ariane.
const FilAriane = ({ items, visible = true }) => {
  const tous = [{ nom: 'Accueil', href: '/' }, ...items];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(filArianeJsonLd(tous)) }} />
      {visible && (
        <nav aria-label="Fil d'Ariane" className="bg-white border-b">
          <ol className="container mx-auto px-4 py-3 flex flex-wrap items-center gap-2 text-sm text-gray-600">
            {tous.map((item, i) => {
              const dernier = i === tous.length - 1;
              return (
                <li key={item.href} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {dernier ? (
                    <span className="text-gray-900 font-medium" aria-current="page">{item.nom}</span>
                  ) : (
                    <Link href={item.href} className="hover:text-[#ef6110]">{item.nom}</Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}
    </>
  );
};

export default FilAriane;
