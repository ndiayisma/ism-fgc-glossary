import type { Metadata } from "next";
import { Roboto } from "next/font/google";

import GameStyleFilter from "../components/choose/GameStyleFilter";
import Section from "../components/Section";
import FadeIn from "../components/FadeIn";

export const metadata: Metadata = {
  title: "Quel jeu de combat choisir pour débuter ? | BegiGuide",
  description: "Street Fighter 6, Tekken 8, Guilty Gear Strive, Dragon Ball FighterZ… Comparez les jeux de combat par style (traditionnel, anime, tag team, 3D) pour trouver le vôtre.",
};

const roboto = Roboto({ subsets: ['latin'], weight: '500' });

export default function Choose() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="mb-8">
          <FadeIn>
            <h1 className={`${roboto.className} text-5xl font-extrabold text-white tracking-tight`}>Quel jeu choisir ?</h1>
            <p className="mt-4 text-white/80 leading-relaxed">
              Vous voulez débuter sur un jeu en particulier après avoir vu quelques gameplays mais ne savez pas sur lequel vous investir ou de jouer occasionnellement ?
            </p>
          </FadeIn>

          <FadeIn delay={150}>
            <Section id="style-de-jeu" title="Par style de jeu">
              <p className="text-lg text-white/80 leading-relaxed mb-6">
                Tous les jeux de combat ne se jouent pas pareil : chaque jeu a ses propres réflexes et son propre rythme. Filtrez par style pour voir des exemples et comprendre à quoi vous attendre :
              </p>
              <GameStyleFilter />
            </Section>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}