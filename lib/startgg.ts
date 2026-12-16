import "server-only";
import { unstable_cache } from "next/cache";

/**
 * Client minimal pour l'API GraphQL de start.gg.
 * Ce fichier ne tourne QUE côté serveur ("server-only") : le token
 * STARTGG_TOKEN (dans .env.local) n'est jamais envoyé au navigateur.
 */

const API_URL = "https://api.start.gg/gql/alpha";

/** Éditions d'EVO proposées sur la page (slug start.gg → libellé). */
export const EVO_EDITIONS = [
  { slug: "cotw-still-green-21", label:"Still Green"},
  { slug: "evo-france-2026", label: "EVO FRANCE"},
  { slug: "evo-2026", label: "EVO 2026" },
  { slug: "evo-japan-2026-presented-by-levtech", label: "EVO Japan 2026" },
  { slug: "evo-2025", label: "EVO 2025" },
  { slug: "evo-2024", label: "EVO 2024" },
  { slug: "evo-2023", label: "EVO 2023" },
] as const;

export type EvoEvent = {
  id: number;
  name: string;
  slug: string;
  numEntrants: number | null;
  videogame: string | null;
};

export type EvoTournament = {
  name: string;
  city: string | null;
  startAt: number | null;
  endAt: number | null;
  numAttendees: number | null;
  events: EvoEvent[];
};

export type Standing = {
  placement: number;
  name: string;
  prefix: string | null;
};

export class StartggError extends Error {}

async function query<T>(gql: string, variables: Record<string, unknown>): Promise<T> {
  const token = process.env.STARTGG_TOKEN;
  if (!token) {
    throw new StartggError("STARTGG_TOKEN manquant : ajoute-le dans .env.local puis relance le serveur.");
  }

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query: gql, variables }),
    cache: "no-store", // le cache est géré par unstable_cache plus bas
  });

  if (!res.ok) {
    throw new StartggError(`start.gg a répondu ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length) {
    throw new StartggError(json.errors.map((e) => e.message).join(" / "));
  }
  if (!json.data) {
    throw new StartggError("Réponse vide de start.gg");
  }
  return json.data;
}

const TOURNAMENT_QUERY = /* GraphQL */ `
  query EvoTournament($slug: String!) {
    tournament(slug: $slug) {
      name
      city
      startAt
      endAt
      numAttendees
      events {
        id
        name
        numEntrants
        slug
        videogame { name }
      }
    }
  }
`;

const STANDINGS_QUERY = /* GraphQL */ `
  query EventStandings($eventId: ID!, $perPage: Int!) {
    event(id: $eventId) {
      standings(query: { page: 1, perPage: $perPage }) {
        nodes {
          placement
          entrant {
            name
            participants { gamerTag prefix }
          }
        }
      }
    }
  }
`;

type RawTournament = {
  tournament: {
    name: string;
    city: string | null;
    startAt: number | null;
    endAt: number | null;
    numAttendees: number | null;
    events: { id: number; name: string; slug: string; numEntrants: number | null; videogame: { name: string } | null }[] | null;
  } | null;
};

type RawStandings = {
  event: {
    standings: {
      nodes: {
        placement: number;
        entrant: { name: string; participants: { gamerTag: string; prefix: string | null }[] | null } | null;
      }[] | null;
    } | null;
  } | null;
};

/** Infos d'une édition d'EVO + liste de ses jeux, du plus gros au plus petit. Cache 6 h. */
export const getEvoTournament = unstable_cache(
  async (slug: string): Promise<EvoTournament | null> => {
    const data = await query<RawTournament>(TOURNAMENT_QUERY, { slug });
    const t = data.tournament;
    if (!t) return null;

    const events = (t.events ?? [])
      .map((e) => ({
        id: e.id,
        name: e.name,
        numEntrants: e.numEntrants,
        slug: e.slug,
        videogame: e.videogame?.name ?? null,
      }))
      .sort((a, b) => (b.numEntrants ?? 0) - (a.numEntrants ?? 0));

    return { ...t, events };
  },
  ["startgg-tournament"],
  { revalidate: 60 * 60 * 6 },
);

/** Top N d'un jeu (event start.gg). Cache 1 h. */
export const getEventStandings = unstable_cache(
  async (eventId: number, perPage = 8): Promise<Standing[]> => {
    const data = await query<RawStandings>(STANDINGS_QUERY, { eventId, perPage });
    const nodes = data.event?.standings?.nodes ?? [];

    return nodes.map((n) => {
      // Pour un joueur solo, on prend le gamerTag + sponsor ; sinon le nom d'équipe.
      const solo = n.entrant?.participants?.length === 1 ? n.entrant.participants[0] : null;
      return {
        placement: n.placement,
        name: solo?.gamerTag ?? n.entrant?.name ?? "?",
        prefix: solo?.prefix || null,
      };
    });
  },
  ["startgg-standings"],
  { revalidate: 60 * 60 },
);
