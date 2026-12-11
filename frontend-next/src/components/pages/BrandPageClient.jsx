'use client';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Phone, Mail, Building2, FileText, Minimize2, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { machinesData, isAccessible } from '@/data/machinesData';
import { brandsSimple } from '@/data/brandsSimple';
import { images } from '@/data/images';
import BrandLogo from '@/components/BrandLogo';
import { getBrandCatalogue } from '@/data/catalogues';
import CatalogueDownloadButton from '@/components/pages/CatalogueDownloadButton';
import FaqList from '@/components/FaqList';
import { getSeoMarque } from '@/data/seoMarques';
import { installations, lieuInstallation } from '@/data/installations';

// Une section de contenu refondu (cahier SEO) : titre, intro, sous-sections, liste, paragraphes, liens.
// Sous-section : capacite: true affiche la capacité de la fiche mot pour mot (D11) ; sans slug, pas de lien.
const SeoSection = ({ sec, first }) => (
  <div className={first ? '' : 'mt-16'}>
    <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">{sec.titre}</h2>
    {sec.intro && <p className="text-gray-700 leading-relaxed mb-6">{sec.intro}</p>}
    {sec.sousSections?.map((ss) => {
      const capacite = ss.capacite && ss.slug ? machinesData.find((m) => m.slug === ss.slug)?.capacite : null;
      return (
        <div key={ss.titre} className="mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            {ss.slug ? (
              <Link href={'/machine/' + ss.slug} className="hover:text-[#ef6110] transition-colors">{ss.titre}</Link>
            ) : ss.titre}
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">{ss.texte}</p>
          {capacite && (
            <p className="text-sm text-gray-700 mb-4">
              <span className="font-semibold text-gray-900">Capacité : </span>{capacite}
            </p>
          )}
          {ss.specs && (
            <table className="w-full text-sm mb-4">
              <tbody>
                {ss.specs.map(([label, value]) => (
                  <tr key={label} className="border-b border-gray-100">
                    <th scope="row" className="py-2 pr-4 text-left font-semibold text-gray-900">{label}</th>
                    <td className="py-2 text-gray-700">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {ss.slug && (
            <Link href={'/machine/' + ss.slug} className="text-[#ef6110] hover:underline text-sm font-semibold">
              Voir la fiche →
            </Link>
          )}
        </div>
      );
    })}
    {sec.liste && (
      <ul className="space-y-3">
        {sec.liste.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <CheckCircle size={20} className="text-[#ef6110] flex-shrink-0 mt-0.5" />
            <span className="text-gray-700">{item}</span>
          </li>
        ))}
      </ul>
    )}
    {sec.paragraphes?.map((p) => (
      <p key={p} className="text-gray-700 leading-relaxed mb-4">{p}</p>
    ))}
    {[sec.lien, ...(sec.liens || [])].filter(Boolean).length > 0 && (
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-6">
        {[sec.lien, ...(sec.liens || [])].filter(Boolean).map((l) => (
          <Link key={l.href} href={l.href} className="text-[#ef6110] hover:underline text-sm font-semibold">
            {l.label} →
          </Link>
        ))}
      </div>
    )}
  </div>
);

const BrandPage = ({ brandSlug, descriptionInitiale = null }) => {
  // brandSlug from props
  const brandInfo = brandsSimple.find(b => b.slug === brandSlug);
  const brandMachines = machinesData.filter(m => m.fabricant_slug === brandSlug);
  const brandCatalogue = getBrandCatalogue(brandSlug);
  const accessibleModels = brandMachines.filter(isAccessible);
  // Gamme du lien « Pourquoi une machine accessible ? » : chaudronnerie si tous les modèles accessibles y figurent
  const gammeAccessible = accessibleModels.length > 0 &&
    accessibleModels.every((m) => (m.categories || [m.categorie]).includes('Chaudronnerie')) ? 'chaudronnerie' : 'usinage';
  // Contenu refondu (cahier SEO 3.2 / 3.9) : sections ajoutées, rien n'est retiré du gabarit
  const seo = getSeoMarque(brandSlug);
  const seoInstallationSection = seo?.sections.find((sec) => sec.installation) || null;
  const sectionsAvantCatalogue = (seo?.sections || []).filter((sec) => !sec.installation && !sec.apresCatalogue);
  const sectionsApresCatalogue = (seo?.sections || []).filter((sec) => !sec.installation && sec.apresCatalogue);
  // Installations liées : celle de la section refondue, sinon toutes celles de la marque (installations.js, champ marques)
  const brandInstallations = seoInstallationSection
    ? installations.filter((x) => x.slug === seoInstallationSection.installation)
    : installations.filter((x) => (x.marques || []).includes(brandSlug));
  const [brandDescription, setBrandDescription] = useState(descriptionInitiale);
  const [loading, setLoading] = useState(!descriptionInitiale);

  // Repli : chargement côté navigateur si la page serveur n'a pas fourni la description
  useEffect(() => {
    if (descriptionInitiale) return;
    const loadDescription = async () => {
      try {
        const response = await fetch('/brandDescriptions.json');
        const data = await response.json();
        if (brandSlug && data[brandSlug]) {
          setBrandDescription(data[brandSlug]);
        }
      } catch (error) {
        console.error('Error loading brand description:', error);
      } finally {
        setLoading(false);
      }
    };
    loadDescription();
  }, [brandSlug, descriptionInitiale]);

  // Fonction pour obtenir l'image de la machine
  const getMachineImage = (machine) => {
    if (machine.photo) return machine.photo;
    return images.usinage.cncLathe1;
  };

  if (!brandInfo) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold">Marque non trouvée</h1>
        <Link href="/marques" className="text-[#ef6110] hover:underline mt-4 inline-block">
          Retour aux marques
        </Link>
      </div>
    );
  }

  return (
    <>
      
    <div className="min-h-screen bg-gray-50">
      {/* Hero Header with Brand Logo */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        <div className="container mx-auto px-4 relative">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/marques" className="hover:text-white transition-colors">Marques</Link>
            <span>/</span>
            <span className="text-white">{brandInfo.nom}</span>
          </nav>
          
          <div className="flex flex-col lg:flex-row lg:items-center gap-8">
            {/* Brand Logo */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <BrandLogo brandSlug={brandSlug} size="xl" />
            </div>
            
            {/* Brand Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                {(brandInfo.categories || []).map(cat => (
                  <span key={cat} className={'px-4 py-1.5 rounded-full text-sm font-semibold ' +
                    (cat === 'usinage' ? 'bg-blue-500 text-white' : 'bg-purple-500 text-white')
                  }>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </span>
                ))}
              </div>
              
              {seo?.h1 ? (
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{seo.h1}</h1>
              ) : (
                <h1 className="text-5xl md:text-6xl font-bold mb-4">
                  {brandInfo.nom}
                </h1>
              )}
              
              {brandDescription && (
                <p className="text-xl text-gray-300 mb-4">
                  {brandDescription.sector}
                </p>
              )}
              {(seo?.intro || brandDescription?.shortDescription) && (
                <p className="text-gray-300 max-w-3xl mb-4">
                  {seo?.intro || brandDescription.shortDescription}
                </p>
              )}
              
              <div className="flex items-center gap-6 text-gray-300">
                <div className="flex items-center gap-2">
                  <Building2 size={20} />
                  <span>{brandMachines.length} machine{brandMachines.length > 1 ? 's' : ''} disponible{brandMachines.length > 1 ? 's' : ''}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Machines List */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Machines {brandInfo.nom} disponibles
            </h2>
            <span className="px-4 py-2 bg-[#ef6110] text-white rounded-full font-semibold">
              {brandMachines.length} modèle{brandMachines.length > 1 ? 's' : ''}
            </span>
          </div>

          {brandMachines.length === 0 ? (
            <Card className="border-2 border-dashed border-gray-300">
              <CardContent className="p-12 text-center">
                <p className="text-xl text-gray-600 mb-4">
                  Aucune machine {brandInfo.nom} disponible actuellement en stock.
                </p>
                <p className="text-gray-500 mb-6">
                  Nous pouvons rechercher ce modèle dans notre réseau européen.
                </p>
                <Link href="/contact">
                  <Button className="bg-[#ef6110] hover:bg-[#d45510]">
                    Contactez-nous pour vos besoins
                    <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {brandMachines.map((machine) => {
                const machineImage = getMachineImage(machine);
                const hasRealPhoto = !!machine.photo;
                return (
                  <Link key={machine.id} href={'/machine/' + machine.slug}>
                    <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-[#ef6110] bg-white">
                      <CardContent className="p-6">
                        {/* Machine Image */}
                        <div className="relative w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-4 overflow-hidden">
                          <img 
                            src={machineImage}
                            alt={brandInfo.nom + ' ' + machine.modele}
                            className="w-full h-full object-contain bg-white hover:scale-105 transition-transform duration-500"
                          />
                          {hasRealPhoto && (
                            <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold">
                              Photo réelle
                            </div>
                          )}
                        </div>
                        
                        {/* Model */}
                        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
                          {machine.modele}
                        </h3>
                        
                        {/* Type */}
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {machine.type}
                        </p>
                        
                        {/* Capacity */}
                        {machine.capacite && (
                          <p className="text-xs text-gray-500 mb-4 line-clamp-1">
                            {machine.capacite}
                          </p>
                        )}
                        
                        {/* Sub Category Badge */}
                        {machine.sous_categorie && (
                          <div className="mb-3">
                            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                              {machine.sous_categorie}
                            </span>
                          </div>
                        )}
                        
                        {/* CTA */}
                        <div className="flex items-center text-[#ef6110] font-medium text-sm">
                          Voir la fiche
                          <ArrowRight size={16} className="ml-1" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Modèles accessibles (cahier SEO section 6) : même encadré que le catalogue */}
      {accessibleModels.length > 0 && (
        <section className="py-8 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-2 border-[#ef6110]/20 bg-gradient-to-r from-orange-50 to-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#ef6110]/10 p-3 rounded-xl flex-shrink-0">
                      <Minimize2 className="text-[#ef6110]" size={28} />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-lg font-bold text-gray-900">Modèles accessibles</h2>
                      <p className="text-sm text-gray-600 mb-4">
                        Pour un petit atelier, une TPE ou un service maintenance : {accessibleModels.length === 1 ? 'ce modèle' : 'ces modèles'} {brandInfo.nom} {accessibleModels.length === 1 ? 'fait' : 'font'} partie
                        de notre sélection de machines accessibles, livrées rapidement, avec le même SAV Ernault Services que les grosses machines.
                      </p>
                      {/* Précision facultative par marque (seoMarques.accessibleTexte) */}
                      {seo?.accessibleTexte && <p className="text-sm text-gray-700 mb-4">{seo.accessibleTexte}</p>}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {accessibleModels.map((m) => (
                          <Link
                            key={m.slug}
                            href={'/machine/' + m.slug}
                            className="px-4 py-2 bg-white border border-[#ef6110] rounded-full text-gray-900 font-medium text-sm hover:text-[#ef6110] transition-colors"
                          >
                            {m.designation}
                          </Link>
                        ))}
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm font-semibold">
                        <Link href="/contact" className="text-[#ef6110] hover:underline">
                          Demander une sélection adaptée à votre budget →
                        </Link>
                        <Link href={`/gamme/${gammeAccessible}#machines-accessibles`} className="text-gray-600 hover:text-[#ef6110] transition-colors">
                          Pourquoi une machine accessible ?
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Sections refondues (cahier SEO) : modèles et caractéristiques, pour quels ateliers */}
      {seo && sectionsAvantCatalogue.length > 0 && (
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {sectionsAvantCatalogue.map((sec, i) => <SeoSection key={sec.titre} sec={sec} first={i === 0} />)}
            </div>
          </div>
        </section>
      )}

      {/* Installation liée (bloc Technidrill pour CMZ, sinon installations de la marque) */}
      {(seoInstallationSection || brandInstallations.length > 0) && (
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">
                {seoInstallationSection ? seoInstallationSection.titre : 'Installation récente'}
              </h2>
              {seoInstallationSection?.paragraphes?.map((p) => (
                <p key={p} className="text-gray-700 leading-relaxed mb-4">{p}</p>
              ))}
              <div className="space-y-4">
                {brandInstallations.map((inst) => (
                  <Link key={inst.slug} href={'/installations/' + inst.slug} className="block bg-gray-50 rounded-xl p-5 group mt-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <MapPin size={14} className="text-[#ef6110] flex-shrink-0" />
                      <span>{[inst.client, lieuInstallation(inst)].filter(Boolean).join(' · ')}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[#ef6110] transition-colors">{inst.titre}</h3>
                    <span className="text-[#ef6110] text-sm font-semibold">Voir l'installation →</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Sections refondues (cahier SEO) : SAV et occasion */}
      {seo && sectionsApresCatalogue.length > 0 && (
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {sectionsApresCatalogue.map((sec, i) => <SeoSection key={sec.titre} sec={sec} first={i === 0} />)}
            </div>
          </div>
        </section>
      )}

      {/* Catalogue de la marque */}
      {brandCatalogue && (
        <section className="py-8 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-2 border-[#ef6110]/20 bg-gradient-to-r from-orange-50 to-white">
                <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-[#ef6110]/10 p-3 rounded-xl flex-shrink-0">
                      <FileText className="text-[#ef6110]" size={28} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">{seo?.catalogueTitre || 'Catalogue ' + brandInfo.nom}</h2>
                      <p className="text-sm text-gray-600">Documentation complète de la gamme {brandInfo.nom} au format PDF.</p>
                    </div>
                  </div>
                  <CatalogueDownloadButton
                    catalogueName={'Catalogue ' + brandInfo.nom}
                    catalogueFile={brandCatalogue.file}
                    source={'Marque : ' + brandInfo.nom}
                    label="Télécharger le catalogue"
                    className="whitespace-nowrap flex-shrink-0"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Brand Description - SEO Content */}
      {brandDescription && brandDescription.fullDescription && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b border-gray-200 pb-4">
                À propos de {brandInfo.nom}
              </h2>
              <div className="prose prose-lg max-w-none
                prose-headings:font-bold prose-headings:text-gray-900
                prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
                prose-strong:text-gray-900
              ">
                {brandDescription.fullDescription.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="text-gray-700 leading-relaxed mb-6">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ (cahier SEO), en fin de page */}
      {seo?.faq && (
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Questions fréquentes</h2>
              <FaqList items={seo.faq} />
            </div>
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="py-16 bg-gradient-to-r from-[#ef6110] to-[#d45510] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {seo?.ctaTitre || `Intéressé par une machine ${brandInfo.nom} ?`}
            </h2>
            <p className="text-xl mb-8 text-white/90">
              {seo?.ctaTexte || "Notre équipe d'experts vous accompagne dans le choix de votre équipement, du conseil technique à la livraison sur site."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-[#ef6110] hover:bg-gray-100 font-semibold px-8">
                  {seo?.ctaBouton || 'Demander un devis'}
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <a href="tel:+33603315688">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#ef6110] font-semibold px-8">
                  <Phone className="mr-2" size={20} />
                  Nous appeler
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Other Brands Suggestion */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Découvrez aussi nos autres marques
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {brandsSimple
              .filter(b => b.slug !== brandSlug && b.categories?.some(c => brandInfo.categories?.includes(c)))
              .slice(0, 6)
              .map((brand) => (
                <Link key={brand.slug} href={'/marque/' + brand.slug}>
                  <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-[#ef6110]">
                    <CardContent className="p-4 flex items-center gap-3">
                      <BrandLogo brandSlug={brand.slug} size="sm" />
                      <span className="font-semibold text-gray-900">{brand.nom}</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/marques">
              <Button variant="outline" className="border-[#ef6110] text-[#ef6110] hover:bg-[#ef6110] hover:text-white">
                Voir toutes les marques
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};

export default BrandPage;
