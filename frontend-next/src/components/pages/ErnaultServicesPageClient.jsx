'use client';
import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle, Phone, Package, Factory, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FaqList from '@/components/FaqList';
import ZoneInterventionSection from '@/components/ZoneInterventionSection';
import { ernaultFaq } from '@/data/services';

const TIMELINE = [
  { year: '1892', text: "Fondation de la maison Ernault par Henri Ernault, qui rejoint ensuite la maison Colmant." },
  { year: '1934', text: "Fusion avec Batignolles Châtillon : naissance d'Ernault Batignolles." },
  { year: '1962', text: "Fusion avec Somua : Ernault Somua renforce son leadership dans le secteur." },
  { year: '1985', text: "Collaboration avec Toyoda Automation : gamme innovante en tournage, bancs en granitan et centres d'usinage." },
  { year: '1994', text: "Le Groupe Cato réunit Cazeneuve, Ernault, Somab, Sydéric, Vernier et Cincinnati." },
  { year: '1980-2007', text: "Plus de 600 centres et 2 000 tours à commande numérique construits." },
  { year: '2007', text: "Ernault Services reprend la marque et les activités de services clients, portée par cinq associés d'Arcane Group." },
];

const ACTIVITES = [
  "Préparation et installation de machines-outils",
  "Réparation en atelier de machines-outils",
  "Intervention sur site : maintenance curative, préventive…",
  "Contrôle géométrique et ballbar, ajout d'accessoires et robotisation",
  "Réparation de broches, tourelles et diviseurs",
  "Rectification de pièces mécaniques (petites et grandes dimensions) et grattage turcite",
  "Vente de pièces détachées : hydrauliques, pneumatiques, électroniques, électriques, mécaniques…",
  "Hotline clients gratuite et diagnostic à distance",
  "Formation de vos opérateurs à la prise en main de la machine et de ses options",
];

// Déroulé d'une demande de SAV (sources : pages Services du site).
const ETAPES = [
  {
    title: 'Appel et diagnostic à distance',
    text: "Vous décrivez la machine et le défaut constaté. Un technicien pose un premier diagnostic par téléphone et règle le problème à distance quand c'est possible, sans arrêt supplémentaire de votre production.",
  },
  {
    title: 'Intervention sur site',
    text: "Si un déplacement est nécessaire, un technicien itinérant intervient dans votre atelier : recherche de panne, réparation, tests de fonctionnement, vérifications de sécurité et remise en route.",
  },
  {
    title: 'Réparation en atelier si besoin',
    text: "Broches, tourelles et diviseurs sont réparés dans l'atelier d'Ernault Services, équipé d'une salle climatisée et de bancs d'essais.",
  },
];

// Effectifs volontairement non chiffrés tant que JB n'a pas tranché (cahier SEO, section 3.7).
const EQUIPE = [
  "Techniciens d'intervention et d'atelier",
  "Responsable d'atelier broches",
  "Technicien logistique et gestion des pièces détachées",
  "Chargés d'affaires, devis et hotline",
];

const STATS = [
  { icon: Phone, value: 'Gratuite', label: 'Hotline clients, assistance téléphonique' },
  { icon: Package, value: '100 000', label: 'références pièces détachées, dont 12 000 en stock' },
  { icon: Factory, value: '1 600 m²', label: "d'atelier : salle climatisée, bancs d'essais, broches et tourelles" },
];

const ErnaultServicesPageClient = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="container mx-auto px-4">
          <Link href="/services" className="inline-flex items-center text-gray-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft size={16} className="mr-1" /> Nos services
          </Link>
          <div className="bg-white rounded-2xl px-6 py-4 inline-block mb-6 shadow-xl">
            <img src="/images/ernault-services-logo.png" alt="Ernault Services" className="h-12 w-auto object-contain" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Ernault Services, le SAV des machines vendues par ALMA</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Installation, hotline, réparation, options et pièces détachées. Chaque machine vendue par ALMA est suivie
            sur toute sa durée de vie par Ernault Services, le SAV exclusif du réseau Arcane Group.
          </p>
        </div>
      </section>

      {/* Héritage - timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <span className="text-sm font-semibold text-[#ef6110] uppercase tracking-wide">Notre héritage</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">Qui est Ernault Services</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ernault Services est une société installée à Rocheservière, en Vendée. Elle a été créée en avril 2007
              pour reprendre les activités de services clients d'Ernault SA, à Cholet, héritière de la maison Ernault
              fondée en 1892.
            </p>
            <p className="text-gray-700 leading-relaxed mb-10">
              Elle est aujourd'hui le SAV exclusif du réseau{' '}
              <Link href="/arcane-group" className="text-[#ef6110] hover:underline">Arcane Group</Link>, dont ALMA
              Machines-Outils est membre. Selon ernault.com, elle est aussi le SAV exclusif en France des centres
              d'usinage <Link href="/marque/hartford" className="text-[#ef6110] hover:underline">Hartford</Link> depuis
              septembre 2010.
            </p>

            <div className="relative border-l-2 border-gray-200 pl-8 space-y-8">
              {TIMELINE.map((m, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-[#ef6110] ring-4 ring-white" />
                  <div className="text-lg font-bold text-gray-900">{m.year}</div>
                  <p className="text-gray-700 mt-1">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Aujourd'hui - activités */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <span className="text-sm font-semibold text-[#ef6110] uppercase tracking-wide">Ernault Services aujourd'hui</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">Ce qui est couvert</h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              L'activité d'Ernault Services est entièrement tournée vers la machine-outil et sa maintenance, de
              l'installation à la réparation. Le détail de chaque prestation est sur nos pages{' '}
              <Link href="/services/installation-intervention" className="text-[#ef6110] hover:underline">installation et intervention</Link>,{' '}
              <Link href="/services/hotline-formations" className="text-[#ef6110] hover:underline">hotline et formations</Link> et{' '}
              <Link href="/services/options-machines-outils" className="text-[#ef6110] hover:underline">options et robotisation</Link>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              {ACTIVITES.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-[#ef6110] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chiffres */}
      <section className="py-14 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {STATS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="text-center">
                  <Icon size={28} className="text-[#ef6110] mx-auto mb-3" />
                  <div className="text-3xl font-bold mb-1">{s.value}</div>
                  <div className="text-sm text-gray-400">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Intervention dans le Sud */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <span className="text-sm font-semibold text-[#ef6110] uppercase tracking-wide">Maintenance et dépannage</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">Comment se passe une intervention dans le Sud</h2>
            <p className="text-gray-700 leading-relaxed mb-10">
              Votre atelier est en Provence-Alpes-Côte d'Azur, dans le Gard, dans l'Hérault ou en Corse ? La demande
              suit le même déroulé, que la machine soit en panne ou qu'il s'agisse d'une maintenance préventive.
            </p>
            <div className="relative border-l-2 border-gray-200 pl-8 space-y-8">
              {ETAPES.map((e, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-[#ef6110] ring-4 ring-white" />
                  <div className="text-lg font-bold text-gray-900">{i + 1}. {e.title}</div>
                  <p className="text-gray-700 mt-1">{e.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Machines d'autres marques */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Machines d'autres marques : que pouvons-nous faire ?</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ernault Services garde de l'histoire d'Ernault un savoir-faire sur ses machines-outils et assure le SAV
              des centres d'usinage Hartford en France. Ses techniciens interviennent sur les tours, centres d'usinage
              et scies : maintenance préventive et curative, géométrie, contrôle ballbar, rénovation, déménagement.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Votre machine n'a pas été achetée chez ALMA ? Envoyez-nous la marque, le modèle, l'année, la commande
              numérique et le défaut constaté. Nous vous disons rapidement si une intervention est possible et sous
              quelle forme.
            </p>
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Users size={32} className="text-[#ef6110] mx-auto mb-3" />
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Notre équipe</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {EQUIPE.map((e, i) => (
                <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
                  <CheckCircle size={20} className="text-[#ef6110] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{e}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Zone d'intervention */}
      <ZoneInterventionSection withMap />

      {/* FAQ */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Questions fréquentes sur le SAV</h2>
            <FaqList items={ernaultFaq} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#ef6110] to-[#d45510] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Une machine à installer, dépanner ou faire évoluer ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Décrivez-nous la machine et votre besoin : nous vous orientons vers la bonne intervention.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <Button size="lg" className="bg-white text-[#ef6110] hover:bg-gray-100 font-semibold">
                Voir nos services
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold">
                Contactez-nous
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ErnaultServicesPageClient;
