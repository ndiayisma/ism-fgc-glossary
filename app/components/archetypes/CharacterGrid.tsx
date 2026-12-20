import { Roboto } from "next/font/google";

const roboto = Roboto({ subsets: ["latin"], weight: "500" });

export type Character = {
  name: string;
  game: string;
  portrait: string;
  gameLogo: string;
  /** Remonte le portrait dans son cadre (en % de la hauteur), utile pour les images larges. */
  offsetY?: number;
};

/**
 * Grille de personnages illustrant un archétype (portrait + nom + logo du jeu).
 * Composant partagé afin de garder le même rendu sur toutes les pages d'archétypes.
 */
export default function CharacterGrid({
  title,
  characters,
}: {
  title?: string;
  characters: Character[];
}) {
  return (
    <div className="mt-10">
      {title && (
        <h2 className={`${roboto.className} text-2xl font-bold text-white py-4`}>
          {title}
        </h2>
      )}
      {/* max-w calé sur 4 cartes (w-40) + 3 gaps (gap-6) pour ne jamais dépasser 4 par ligne */}
      <div className="flex flex-wrap justify-center gap-6 max-w-[44.5rem] mx-auto">
        {characters.map((char) => (
          <div
            key={char.name}
            className="group flex flex-col items-center gap-3 w-36 sm:w-40 rounded-xl bg-white/5 border border-white/10 p-3 hover:bg-white/10 hover:border-purple-400/40 hover:-translate-y-1 transition-all duration-300"
          >
            {/* 1. Cadre du portrait : le perso reste à l'intérieur (overflow-hidden) */}
            <div className="relative w-full h-40 sm:h-44 overflow-hidden rounded-lg bg-gradient-to-b from-purple-300/25 via-white/10 to-transparent">
              <img
                src={char.portrait}
                alt={`Portrait de ${char.name}`}
                style={char.offsetY ? { translate: `0 -${char.offsetY}%` } : undefined}
                className="absolute inset-0 w-full h-full object-contain object-bottom pt-2 origin-bottom transition-transform duration-300 group-hover:scale-105"
              />

              {/* 2. Ombre en bas du cadre, par-dessus le perso */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />

              {/* 3. Logo du jeu posé sur l'ombre */}
              <img
                src={char.gameLogo}
                alt={`Logo ${char.game}`}
                className="absolute bottom-2 left-1/2 -translate-x-1/2 h-9 sm:h-10 w-auto max-w-[85%] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
              />
            </div>

            {/* 4. Nom du personnage */}
            <p className={`${roboto.className} text-sm font-semibold text-white text-center leading-tight`}>
              {char.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
