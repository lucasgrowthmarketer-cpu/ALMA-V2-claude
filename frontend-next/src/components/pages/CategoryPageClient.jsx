'use client';
import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Filter, X, ChevronDown, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getMachinesByCategory, getSubCategories, mainCategories, brandsData, isAccessible } from '@/data/machinesData';
import { ACCESSIBLE_ARGUMENTS, MIN_ACCESSIBLE } from '@/data/petitesMachines';
import MachineCard from '@/components/MachineCard';

import { FadeIn } from '@/hooks/useScrollAnimation';

// Libellés d'affichage des sous-catégories (corrige les accents absents des données brutes)
const SUBCAT_LABELS = {
  'DEBIT': 'Débit',
  'EBAVURAGE': 'Ébavurage',
  'ELECTROEROSION': 'Électroérosion',
  'PERCAGE': 'Perçage',
  'POINCONNAGE': 'Poinçonnage',
  'DECOUPE': 'Découpe',
  'DECOUPE LASER': 'Découpe laser',
  'DECOUPE PLASMA': 'Découpe plasma',
  "DECOUPE JET D'EAU": "Découpe jet d'eau",
};
const formatSubCat = (s) => SUBCAT_LABELS[s] || (s.charAt(0) + s.slice(1).toLowerCase());

const CategoryPageClient = ({ category }) => {
  // category received via props
  const allMachines = getMachinesByCategory(category);
  const subCategories = getSubCategories(category);
  const categoryInfo = mainCategories.find(c => c.slug === category);

  const [selectedSubCat, setSelectedSubCat] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [subCatOpen, setSubCatOpen] = useState(false);
  const [brandOpen, setBrandOpen] = useState(false);
  // Filtre « machines accessibles » : état côté navigateur, sans nouvelle URL
  const [accessibleOnly, setAccessibleOnly] = useState(false);
  const accessibleCount = useMemo(() => allMachines.filter(isAccessible).length, [allMachines]);
  const showAccessibleFilter = accessibleCount >= MIN_ACCESSIBLE;

  // Get unique brands in this category
  const brandsInCategory = useMemo(() => {
    const brandSlugs = [...new Set(allMachines.map(m => m.fabricant_slug))];
    return brandsData.filter(b => brandSlugs.includes(b.slug)).sort((a, b) => a.nom.localeCompare(b.nom));
  }, [allMachines]);

  // Filter machines
  const filteredMachines = useMemo(() => {
    let result = allMachines;
    if (selectedSubCat !== 'all') {
      result = result.filter(m => m.sous_categorie === selectedSubCat);
    }
    if (selectedBrand !== 'all') {
      result = result.filter(m => m.fabricant_slug === selectedBrand);
    }
    if (accessibleOnly) {
      result = result.filter(isAccessible);
    }
    return result;
  }, [allMachines, selectedSubCat, selectedBrand, accessibleOnly]);

  // Get brands available for current subcategory filter
  const availableBrands = useMemo(() => {
    let pool = allMachines;
    if (selectedSubCat !== 'all') {
      pool = pool.filter(m => m.sous_categorie === selectedSubCat);
    }
    const brandSlugs = [...new Set(pool.map(m => m.fabricant_slug))];
    return brandsData.filter(b => brandSlugs.includes(b.slug)).sort((a, b) => a.nom.localeCompare(b.nom));
  }, [allMachines, selectedSubCat]);

  const hasActiveFilters = selectedSubCat !== 'all' || selectedBrand !== 'all' || accessibleOnly;
  const resetFilters = () => { setSelectedSubCat('all'); setSelectedBrand('all'); setAccessibleOnly(false); };

  // Depuis la section « machines accessibles » : active le filtre et remonte à la grille
  const showAccessibles = () => {
    setSelectedSubCat('all');
    setSelectedBrand('all');
    setAccessibleOnly(true);
    document.getElementById('grille-machines')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!categoryInfo) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Catégorie non trouvée</h1>
        <Link href="/" className="text-primary hover:underline">Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <>
      
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <Link href="/" className="inline-flex items-center text-gray-300 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={16} className="mr-1" />
            Retour à l'accueil
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Machines {categoryInfo.nom.match(/^[aeiouhAEIOUH]/) ? "d'" + categoryInfo.nom : "de " + categoryInfo.nom}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            {categoryInfo.description}
          </p>
          <div className="mt-6 text-sm text-gray-400">
            {filteredMachines.length} machine{filteredMachines.length > 1 ? 's' : ''} disponible{filteredMachines.length > 1 ? 's' : ''}
            {hasActiveFilters && <span> (filtrées sur {allMachines.length})</span>}
          </div>
        </div>
      </section>

      {/* Filters - deux groupes de pastilles rétractables, only show if category has machines */}
      {allMachines.length > 0 && (
      <section className="bg-white border-b sticky top-[57px] sm:top-[65px] z-30">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-col sm:flex-row sm:items-start sm:gap-8">
            {/* Sous-catégorie (rétractable) */}
            <div className="flex-1 border-b border-gray-100 sm:border-b-0">
              <button
                onClick={() => setSubCatOpen(o => !o)}
                aria-expanded={subCatOpen}
                className="w-full flex items-center justify-between gap-2 py-2.5 text-left"
              >
                <span className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Filter size={15} className="text-[#ef6110]" />
                  Sous-catégorie
                  <span className="font-normal text-gray-400">· {selectedSubCat === 'all' ? 'Toutes' : formatSubCat(selectedSubCat)}</span>
                </span>
                <ChevronDown size={16} className={'text-gray-400 transition-transform shrink-0 ' + (subCatOpen ? 'rotate-180' : '')} />
              </button>
              {subCatOpen && (
                <div className="flex flex-wrap gap-2 pb-3 pt-1">
                  <button
                    onClick={() => { setSelectedSubCat('all'); setSelectedBrand('all'); }}
                    className={'px-3 py-1.5 rounded-full text-sm font-medium transition-all ' + (selectedSubCat === 'all' ? 'bg-[#ef6110] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200')}
                  >
                    Toutes
                  </button>
                  {subCategories.map(sub => (
                    <button
                      key={sub}
                      onClick={() => { setSelectedSubCat(sub); setSelectedBrand('all'); }}
                      className={'px-3 py-1.5 rounded-full text-sm font-medium transition-all ' + (selectedSubCat === sub ? 'bg-[#ef6110] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200')}
                    >
                      {formatSubCat(sub)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Marque (rétractable) */}
            <div className="flex-1">
              <button
                onClick={() => setBrandOpen(o => !o)}
                aria-expanded={brandOpen}
                className="w-full flex items-center justify-between gap-2 py-2.5 text-left"
              >
                <span className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  Marque
                  <span className="font-normal text-gray-400">· {selectedBrand === 'all' ? 'Toutes' : (brandsInCategory.find(b => b.slug === selectedBrand)?.nom || 'Toutes')}</span>
                </span>
                <ChevronDown size={16} className={'text-gray-400 transition-transform shrink-0 ' + (brandOpen ? 'rotate-180' : '')} />
              </button>
              {brandOpen && (
                <div className="flex flex-wrap gap-2 pb-3 pt-1">
                  <button
                    onClick={() => setSelectedBrand('all')}
                    className={'px-3 py-1.5 rounded-full text-sm font-medium transition-all ' + (selectedBrand === 'all' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200')}
                  >
                    Toutes
                  </button>
                  {availableBrands.map(brand => (
                    <button
                      key={brand.slug}
                      onClick={() => setSelectedBrand(brand.slug)}
                      className={'px-3 py-1.5 rounded-full text-sm font-medium transition-all ' + (selectedBrand === brand.slug ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200')}
                    >
                      {brand.nom}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Machines accessibles */}
            {showAccessibleFilter && (
              <div className="py-2 shrink-0">
                <button
                  onClick={() => setAccessibleOnly(c => !c)}
                  aria-pressed={accessibleOnly}
                  className={'px-3 py-1.5 rounded-full text-sm font-medium transition-all ' + (accessibleOnly ? 'bg-[#ef6110] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200')}
                >
                  Accessibles ({accessibleCount})
                </button>
              </div>
            )}

            {/* Réinitialiser */}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 text-sm text-[#ef6110] hover:underline whitespace-nowrap shrink-0 py-2.5"
              >
                <X size={14} />
                Réinitialiser
              </button>
            )}
          </div>
        </div>
      </section>
      )}

      {/* Machines Grid */}
      <section id="grille-machines" className="py-12 scroll-mt-32">
        <div className="container mx-auto px-4">
          {allMachines.length === 0 ? (
            /* Empty category - Coming Soon */
            <div className="max-w-2xl mx-auto text-center py-16">
              <div className="w-20 h-20 bg-[#ef6110]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Filter size={36} className="text-[#ef6110]" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Bientôt disponible</h2>
              <p className="text-lg text-gray-600 mb-6">
                Notre gamme {categoryInfo.nom} est en cours de constitution. 
                Nos experts sélectionnent les meilleurs constructeurs pour vous proposer 
                des machines de qualité.
              </p>
              <p className="text-gray-500 mb-8">
                Vous avez un besoin spécifique en {categoryInfo.nom.toLowerCase()} ? 
                Contactez-nous, nous pouvons déjà vous accompagner.
              </p>
              <Link href="/contact">
                <Button className="bg-[#ef6110] hover:bg-[#d45510] text-white font-semibold px-8 py-3 rounded-full">
                  Contactez-nous
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
            </div>
          ) : filteredMachines.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">Aucune machine trouvée avec ces filtres.</p>
              <button
                onClick={resetFilters}
                className="mt-4 text-[#ef6110] hover:underline"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMachines.map((machine, index) => (
                <FadeIn key={machine.slug} delay={Math.min(index * 80, 400)}>
                  <MachineCard machine={machine} />
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Machines accessibles (cahier SEO section 6) : /gamme/usinage et /gamme/chaudronnerie */}
      {(category === 'usinage' || category === 'chaudronnerie') && showAccessibleFilter && (
        <section id="machines-accessibles" className="py-16 bg-white border-t border-gray-100 scroll-mt-32">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <span className="text-sm font-semibold text-[#ef6110] uppercase tracking-wide">Équiper un petit atelier</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">Machines accessibles et compactes</h2>
              {category === 'usinage' ? (
                <p className="text-gray-700 leading-relaxed mb-8">
                  Centre de perçage, centre d'usinage vertical, tour et fraiseuse par apprentissage, tour conventionnel,
                  scies de débit : {accessibleCount} machines accessibles de notre gamme usinage, pour un atelier qui
                  démarre, une TPE ou un service maintenance. Ce qu'elles changent dans un atelier :
                </p>
              ) : (
                <p className="text-gray-700 leading-relaxed mb-8">
                  Plieuse, cisaille, tonneau d'ébavurage, scies de débit pour l'acier et l'aluminium : {accessibleCount} machines
                  accessibles de notre gamme chaudronnerie, pour un atelier de chaudronnerie, de métallerie ou de serrurerie
                  qui veut s'équiper sans surinvestir. Ce qu'elles changent dans un atelier :
                </p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 mb-10">
                {ACCESSIBLE_ARGUMENTS.map((a) => (
                  <div key={a.title} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-[#ef6110] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-gray-900">
                        {a.href ? <Link href={a.href} className="hover:text-[#ef6110] transition-colors">{a.title}</Link> : a.title}
                      </div>
                      <p className="text-gray-700 text-sm mt-1">{a.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={showAccessibles} className="bg-[#ef6110] hover:bg-[#d45510] text-white font-semibold px-8 py-3 rounded-full">
                  Afficher les {accessibleCount} machines accessibles
                  <ArrowRight className="ml-2" size={18} />
                </Button>
                <Link href="/contact">
                  <Button variant="outline" className="border-[#ef6110] text-[#ef6110] hover:bg-orange-50 font-semibold px-8 py-3 rounded-full w-full sm:w-auto">
                    Demander une sélection adaptée à votre budget
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SEO Content */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h2>Pourquoi choisir Alma pour vos machines {categoryInfo.nom.toLowerCase().match(/^[aeiouh]/) ? "d'" + categoryInfo.nom.toLowerCase() : "de " + categoryInfo.nom.toLowerCase()} ?</h2>
            <p>
              Les machines {categoryInfo.nom.toLowerCase().match(/^[aeiouh]/) ? "d'" + categoryInfo.nom.toLowerCase() : "de " + categoryInfo.nom.toLowerCase()} proposées par Alma représentent une solution performante et fiable
              pour équiper votre atelier industriel. En tant que revendeur agréé, nous vous garantissons des machines neuves
              issues directement de nos constructeurs partenaires.
            </p>
            <p>
              Nous proposons des machines de marques reconnues telles que {brandsInCategory.slice(0, 5).map(b => b.nom).join(', ')},
              garantissant qualité et longévité. Notre service inclut l'installation sur site, la formation de vos équipes
              et un support technique complet.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#ef6110] to-[#d45510] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Besoin de conseil ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Nos experts vous accompagnent dans le choix de la machine adaptée à votre activité.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-[#ef6110] hover:bg-gray-100 font-semibold">
              Contactez-nous
            </Button>
          </Link>
        </div>
      </section>
    </div>
    </>
  );
};

export default CategoryPageClient;
