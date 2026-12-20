import type { Metadata } from "next";
import Link from "next/link";

import { Roboto } from "next/font/google";

export const metadata: Metadata = {
  title: "Archétypes de personnages dans les jeux de combat | BegiGuide",
  description: "Shoto, grappler, rushdown, zoner, marionnettiste, stances : comprenez les grands archétypes de personnages des jeux de combat pour choisir votre main.",
};

const roboto = Roboto({ subsets: ['latin'], weight: '500' });

const classicArchetypes: Archetype[] = [
  {
    name: "Shoto",
    subtitle: "Equilibré",
    description: "Des personnages polyvalents avec un équilibre entre attaque, défense et mobilité.",
    href: "/archetypes/shoto",
    icon: "/exemples/Ryu-sf5-artwork.webp",
  },
  {
    name: "Grappler",
    subtitle: "Catcheur",
    description: "Des personnages puissants au corps à corps avec des prises et des attaques de projection.",
    href: "/archetypes/grappler",
    icon: "/exemples/king-artwork.jpg",
  },
  {
    name: "Rushdown",
    subtitle: "Agressif",
    description: "Des personnages agressifs qui cherchent à maintenir la pression sur l'adversaire.",
    href: "/archetypes/rushdown",
    icon: "/exemples/cammy-sf5-artwork.webp",
  },
  {
    name: "Zoner",
    subtitle: "À distance",
    description: "Des personnages qui excellent à contrôler l'espace et à maintenir l'adversaire à distance.",
    href: "/archetypes/zoner",
    icon: "/exemples/dbfz_artwork.jpg",
  },
];

// Archétypes plus spécifiques, souvent moins adaptés pour débuter.
// Sans artwork (icon), la carte utilise un dégradé en fond.
const advancedArchetypes: Archetype[] = [
  {
    name: "Marionnettiste",
    subtitle: "Double personnage",
    description: "Des personnages qui contrôlent deux combattants à la fois pour créer des mix-ups difficiles à anticiper.",
    href: "/archetypes/puppet",
    icon: "/exemples/carl-clover.png",
    gradient: "from-indigo-700 to-purple-900",
  },
  {
    name: "Stances",
    subtitle: "Postures multiples",
    description: "Des personnages qui changent de posture, chacune avec ses propres attaques et déplacements.",
    href: "/archetypes/stances",
    gradient: "from-teal-700 to-cyan-900",
  },
  {
    name: "Low HP",
    subtitle: "PV réduits",
    description: "Des personnages fragiles, Glass Cannons ou Pixies, qui compensent leur faible vie par l'attaque ou la vitesse.",
    href: "/archetypes/lowhp",
    gradient: "from-rose-700 to-red-900",
  },
];

type Archetype = {
  name: string;
  subtitle: string;
  description: string;
  href: string;
  icon?: string;
  gradient?: string;
};

function ArchetypeCard({ archetype }: { archetype: Archetype }) {
  return (
    <Link href={archetype.href} className="group block">
      <div
        className={`overflow-hidden relative w-full h-64 bg-black text-white border border-white/10 hover:border-white/30 rounded-xl text-3xl font-bold z-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:scale-[0.98] ${
          archetype.icon ? "" : `bg-gradient-to-br ${archetype.gradient}`
        }`}
        style={
          archetype.icon
            ? {
                backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${archetype.icon})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>

        {/* Content */}
        <div className="relative z-20 flex flex-col items-center justify-center h-full group-hover:opacity-0 transition-opacity duration-300">
          <h3 className="text-4xl font-bold drop-shadow-lg">{archetype.name}</h3>
          <p className="text-sm mt-2 drop-shadow-lg opacity-90">{archetype.subtitle}</p>
        </div>

        {/* Hover animation spans */}
        <span className="absolute w-full h-full -top-0 -left-0 bg-white scale-x-0 group-hover:scale-x-100 transition-transform group-hover:duration-500 duration-1000 origin-left"></span>
        <span className="absolute w-full h-full -top-0 -left-0 bg-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform group-hover:duration-700 duration-700 origin-left"></span>
        <span className="absolute w-full h-full -top-0 -left-0 bg-gradient-to-r from-purple-700 to-pink-600 scale-x-0 group-hover:scale-x-100 transition-transform group-hover:duration-1000 duration-500 origin-left"></span>

        {/* Explore Text on Hover */}
        <span className="group-hover:opacity-100 opacity-0 absolute inset-0 z-30 flex items-center justify-center text-white font-bold text-lg drop-shadow-lg transition-opacity group-hover:duration-1000 duration-100 px-6 text-center">
          {archetype.description}
        </span>
      </div>
    </Link>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="mb-8">
          <h1 className={`${roboto.className} text-5xl font-extrabold text-white tracking-tight mb-4`}>Archétypes de personnages</h1>
          <p className="mt-2 text-white/80 leading-relaxed py-2">
            Dans les jeux de combat, les personnages sont souvent classés en différents archétypes en fonction de leur style de jeu, de leurs forces et de leurs faiblesses.
            Ces archétypes aident les joueurs à comprendre les rôles que les personnages peuvent jouer dans un match et à choisir celui qui correspond le mieux à leur style de jeu.
            <br />
            Voici une liste des archétypes de personnages les plus courants que vous pouvez trouver dans les jeux de combat :
          </p>
          
          <h2 className={`${roboto.className} text-3xl font-bold text-white mt-12`}>Archétypes classiques</h2>
          <p className="mt-2 text-white/70">Les grandes familles que l&apos;on retrouve dans presque tous les jeux, idéales pour commencer.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
            {classicArchetypes.map((archetype) => (
              <ArchetypeCard key={archetype.href} archetype={archetype} />
            ))}
          </div>

          <h2 className={`${roboto.className} text-3xl font-bold text-white mt-16`}>Archétypes spécifiques</h2>
          <p className="mt-2 text-white/70">Des styles plus particuliers, souvent plus exigeants à prendre en main.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
            {advancedArchetypes.map((archetype) => (
              <ArchetypeCard key={archetype.href} archetype={archetype} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}