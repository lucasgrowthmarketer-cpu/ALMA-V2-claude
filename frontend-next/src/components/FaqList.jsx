import React from 'react';

// Liste de questions / réponses en details/summary natif (sans JavaScript),
// mêmes classes que le menu déroulant du footer et les cartes grises du site.
// items : [{ q: 'Question', a: 'Réponse' }]
const FaqList = ({ items }) => (
  <div className="space-y-3">
    {items.map((item, i) => (
      <details key={i} className="group bg-gray-50 rounded-xl p-4">
        <summary className="list-none cursor-pointer select-none flex items-start justify-between gap-4 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
          <span>{item.q}</span>
          <span className="text-[#ef6110] transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
        </summary>
        <p className="text-gray-700 leading-relaxed mt-3">{item.a}</p>
      </details>
    ))}
  </div>
);

// Balisage schema.org FAQPage à partir des mêmes items.
export const faqJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});

export default FaqList;
