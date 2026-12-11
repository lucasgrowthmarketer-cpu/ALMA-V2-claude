// Nombres affichés sur le site, toujours calculés depuis les données (jamais écrits en dur).
import machinesData from './machines.json';
import brandsSimple from './brands_simple.json';
import categoriesData from './categories.json';

// Une fiche = un slug.
export const nbMachines = new Set(machinesData.map((m) => m.slug)).size;
export const nbMarques = brandsSimple.length;

// Machines et marques d'une gamme (categories.json) : { machines, marques }.
export const compteGamme = (gamme) => {
  const liste = categoriesData[gamme]?.machines || [];
  return {
    machines: new Set(liste.map((m) => m.slug)).size,
    marques: new Set(liste.map((m) => m.fabricant_slug)).size,
  };
};
