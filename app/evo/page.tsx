import Link from "next/link";
import { Roboto } from "next/font/google";

import Section from "../components/Section";
import FadeIn from "../components/FadeIn";
import {
  EVO_EDITIONS,
  StartggError,
  getEventStandings,
  getEvoTournament,
  type EvoTournament,
  type Standing,
} from "@/lib/startgg";

const roboto = Roboto({ subsets: ["latin"], weight: "500" });

export const metadata = {
  title: "Résultats EVO - BegiGuide",
  description: "Les top 8 des différents jeux de combat à l'EVO, récupérés en direct depuis start.gg.",
};

const medal: Record<number, string> = {
  1: "from-yellow-300 to-amber-500 text-black",
  2: "from-slate-200 to-slate-400 text-black",
  3: "from-orange-300 to-orange-600 text-black",
};

function formatDates(t: EvoTournament) {
  if (!t.startAt) return null;
  const fmt = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const start = fmt.format(new Date(t.startAt * 1000));
  if (!t.endAt) return start;
  return `${start} → ${fmt.format(new Date(t.endAt * 1000))}`;
}

function ErrorBox({ message }: { message: string }) {
  return (
    <div className="mt-8 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
      Impossible de charger les données de start.gg : {message}
    </div>
  );
}

export default async function EvoPage({
  searchParams,
}: {
  searchParams: Promise<{ edition?: string; event?: string }>;
}) {
  const params = await searchParams;
  const edition = EVO_EDITIONS.find((e) => e.slug === params.edition) ?? EVO_EDITIONS[0];

  let tournament: EvoTournament | null = null;
  let standings: Standing[] = [];
  let error: string | null = null;

  try {
    tournament = await getEvoTournament(edition.slug);
  } catch (e) {
    error = e instanceof StartggError ? e.message : "erreur inconnue";
    console.error("[evo] tournament", e);
  }

  // Jeu sélectionné : celui de l'URL, sinon le plus gros bracket de l'édition.
  const events = tournament?.events ?? [];
  const selected = events.find((e) => String(e.id) === params.event) ?? events[0] ?? null;

  if (selected && !error) {
    try {
      standings = await getEventStandings(selected.id, 8);
    } catch (e) {
      error = e instanceof StartggError ? e.message : "erreur inconnue";
      console.error("[evo] standings", e);
    }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <FadeIn>
          <h1 className={`${roboto.className} text-5xl font-extrabold text-white tracking-tight`}>Résultats EVO</h1>
          <p className="mt-4 text-white/80 leading-relaxed">
            L&apos;EVO est le plus grand tournoi de jeux de combat au monde. Retrouvez ici le top 8 de chaque jeu,
            récupéré directement depuis start.gg.
          </p>
        </FadeIn>

        {/* Choix de l'édition */}
        <div className="mt-8 flex flex-wrap gap-2">
          {EVO_EDITIONS.map((e) => (
            <Link
              key={e.slug}
              href={`/evo?edition=${e.slug}`}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-300 hover:scale-105 active:scale-95 ${
                e.slug === edition.slug
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white border-transparent shadow-lg shadow-purple-500/20"
                  : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10 hover:border-white/20"
              }`}
            >
              {e.label}
            </Link>
          ))}
        </div>

        {error && <ErrorBox message={error} />}

        {!error && !tournament && <ErrorBox message={`tournoi « ${edition.slug} » introuvable`} />}

        {tournament && (
          <FadeIn delay={100}>
            <Section id="tournoi" title={tournament.name}>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <dt className="text-white/50 uppercase tracking-wide text-xs">Dates</dt>
                  <dd className="text-white mt-1">{formatDates(tournament) ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-white/50 uppercase tracking-wide text-xs">Lieu</dt>
                  <dd className="text-white mt-1">{tournament.city ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-white/50 uppercase tracking-wide text-xs">Participants</dt>
                  <dd className="text-white mt-1">{tournament.numAttendees?.toLocaleString("fr-FR") ?? "—"}</dd>
                </div>
              </dl>

              {/* Choix du jeu */}
              <h3 className="mt-8 mb-3 text-white/70 text-sm uppercase tracking-wide">Jeux</h3>
              <div className="flex flex-wrap gap-2">
                {events.map((ev) => (
                  <Link
                    key={ev.id}
                    href={`/evo?edition=${edition.slug}&event=${ev.id}`}
                    scroll={false}
                    className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                      ev.id === selected?.id
                        ? "bg-purple-500/20 border-purple-400/60 text-purple-200"
                        : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {ev.videogame ?? ev.name}
                    {ev.numEntrants != null && (
                      <span className="ml-2 text-white/40 text-xs">{ev.numEntrants.toLocaleString("fr-FR")}</span>
                    )}
                  </Link>
                ))}
              </div>
            </Section>
          </FadeIn>
        )}

        {selected && !error && (
          <FadeIn delay={200}>
            <Section id="top8" title={`Top 8 — ${selected.videogame ?? selected.name}`}>
              {standings.length === 0 ? (
                <p className="text-white/60">Pas encore de résultats pour ce jeu.</p>
              ) : (
                <ol className="divide-y divide-white/10">
                  {standings.map((s, i) => (
                    <li key={`${s.placement}-${i}`} className="flex items-center gap-4 py-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          medal[s.placement]
                            ? `bg-gradient-to-br ${medal[s.placement]}`
                            : "bg-white/10 text-white/80"
                        }`}
                      >
                        {s.placement}
                      </span>
                      <span className="text-white text-lg">
                        {s.prefix && <span className="text-white/40 mr-2">{s.prefix} |</span>}
                        <span className={roboto.className}>{s.name}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
              <a
                href={`https://www.start.gg/${selected.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-sm text-purple-300 hover:text-purple-200 underline underline-offset-4"
              >
                Voir le bracket complet sur start.gg ↗
              </a>
            </Section>
          </FadeIn>
        )}

        <p className="mt-8 text-xs text-white/40">Données fournies par start.gg, mises à jour toutes les heures.</p>
      </div>
    </div>
  );
}
