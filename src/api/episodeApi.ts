import axios from "axios";
import { EpisodeArraySchema } from "../schemas/episodeSchema";

const URL = "https://rickandmortyapi.com/graphql";

const GET_EPISODES = `
  query GetEpisodes($page: Int) {
    episodes(page: $page) {
      info {
        next
      }
      results {
        id
        episode
        name
        air_date
        characters { id name species status image }
      }
    }
  }
`;

export const fetchEpisodes = async () => {
  const allEpisodes = [];
  let nextPage = 1;

  while (nextPage) {
    const { data } = await axios.post(URL, {
      query: GET_EPISODES,
      variables: { page: nextPage },
    });

    const payload = data.data.episodes;
    const parsed = EpisodeArraySchema.parse(payload.results ?? []);
    allEpisodes.push(...parsed);
    nextPage = payload.info?.next ?? null;
  }

  return allEpisodes;
};
