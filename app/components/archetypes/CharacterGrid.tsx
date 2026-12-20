import { Roboto } from "next/font/google";

const roboto = Roboto({ subsets: ["latin"], weight: "500" });

export type Character = {
  name: string;
  game: string;
  portrait: string;
  gameLogo: string;
  /** Décale le portrait vers le haut dans son cadre (en % de la hauteur), si besoin pour une image. */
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
            className="group flex flex-col w-36 sm:w-40 overflow-hidden rounded-2xl bg-white/[0.04] border border-white/10 hover:border-purple-400/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-950/40 transition-all duration-300"
          >
            {/* 1. Portrait : léger halo derrière, le bas du perso s'efface dans la carte */}
            {/* Zoom ancré en haut (origin-top + object-top) : le perso grossit vers le bas, la tête reste visible */}
            <div
              className="relative h-60 sm:h-64 overflow-hidden bg-[radial-gradient(circle_at_50%_65%,rgba(168,85,247,0.28),transparent_70%)]"
              style={{
                maskImage: "linear-gradient(to bottom, black 65%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 100%)",
              }}
            >
              <img
                src={char.portrait}
                alt={`Portrait de ${char.name}`}
                style={char.offsetY ? { translate: `0 -${char.offsetY}%` } : undefined}
                className="absolute inset-0 w-full h-full object-contain object-top pt-4 origin-top scale-150 transition-transform duration-300 group-hover:scale-[1.6]"
              />
            </div>

            {/* 2. Nom + logo du jeu, sous le portrait */}
            <div className="flex flex-col items-center gap-2 px-3 pt-2 pb-4">
              <p className={`${roboto.className} text-sm font-semibold text-white text-center leading-tight`}>
                {char.name}
              </p>
              <img
                src={char.gameLogo}
                alt={`Logo ${char.game}`}
                className="h-9 w-auto max-w-[80%] object-contain opacity-80 transition-opacity duration-300 group-hover:opacity-100"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
