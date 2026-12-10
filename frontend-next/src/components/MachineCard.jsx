import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import BrandLogo from '@/components/BrandLogo';
import { images } from '@/data/images';

// Carte machine des pages gamme, partagée avec le bloc « Équiper un petit atelier » de l'accueil.
const getMachineImage = (machine) => {
  if (machine.photo) return machine.photo;
  const cat = machine.categorie?.toLowerCase() || '';
  if (cat === 'usinage') return images.usinage.hero;
  if (cat === 'chaudronnerie') return images.chaudronnerie.hero;
  return images.heroWorkshop;
};

const MachineCard = ({ machine }) => {
  const hasPhoto = !!machine.photo;
  return (
    <Link href={'/machine/' + machine.slug}>
      <Card className="group h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          <img
            src={getMachineImage(machine)}
            alt={machine.designation}
            className="w-full h-full object-contain bg-white p-2 group-hover:scale-105 transition-transform duration-500"
          />
          {hasPhoto && (
            <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              Photo réelle
            </div>
          )}
          <div className="absolute top-2 left-2 bg-[#ef6110] text-white text-xs px-2 py-1 rounded-full">
            {machine.sous_categorie}
          </div>
        </div>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <BrandLogo brandSlug={machine.fabricant_slug} size="sm" />
            <span className="text-xs text-gray-500 font-medium">{machine.fabricant}</span>
          </div>
          <h3 className="font-bold text-gray-900 mb-1 group-hover:text-[#ef6110] transition-colors">
            {machine.designation}
          </h3>
          {machine.type && (
            <p className="text-xs text-gray-500 mb-2 line-clamp-2">{machine.type}</p>
          )}
          {machine.capacite && (
            <p className="text-xs text-gray-400">{machine.capacite}</p>
          )}
          <div className="flex items-center text-[#ef6110] text-sm font-semibold mt-3">
            <span>Voir détails</span>
            <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" size={14} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default MachineCard;
