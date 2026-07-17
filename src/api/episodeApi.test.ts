import axios from "axios";
import { describe, expect, it, vi } from "vitest";
import { fetchEpisodes } from "./episodeApi";

vi.mock("axios");

const mockedAxios = vi.mocked(axios, true);

describe("fetchEpisodes", () => {
  it("deve combinar paginas ate nao haver next", async () => {
    mockedAxios.post
      .mockResolvedValueOnce({
        data: {
          data: {
            episodes: {
              info: { next: 2 },
              results: [
                {
                  id: "1",
                  episode: "S01E01",
                  name: "Pilot",
                  air_date: "December 2, 2013",
                  characters: [
                    {
                      id: "c1",
                      name: "Rick Sanchez",
                      species: "Human",
                      status: "Alive",
                      image: "https://example.com/rick.png",
                    },
                  ],
                },
              ],
            },
          },
        },
      })
      .mockResolvedValueOnce({
        data: {
          data: {
            episodes: {
              info: { next: null },
              results: [
                {
                  id: "2",
                  episode: "S01E02",
                  name: "Lawnmower Dog",
                  air_date: "December 9, 2013",
                  characters: [
                    {
                      id: "c2",
                      name: "Morty Smith",
                      species: "Human",
                      status: "Alive",
                      image: "https://example.com/morty.png",
                    },
                  ],
                },
              ],
            },
          },
        },
      });

    const episodes = await fetchEpisodes();

    expect(episodes).toHaveLength(2);
    expect(episodes[0].name).toBe("Pilot");
    expect(episodes[1].name).toBe("Lawnmower Dog");
    expect(mockedAxios.post).toHaveBeenCalledTimes(2);
    expect(mockedAxios.post).toHaveBeenNthCalledWith(
      1,
      "https://rickandmortyapi.com/graphql",
      expect.objectContaining({ variables: { page: 1 } }),
    );
    expect(mockedAxios.post).toHaveBeenNthCalledWith(
      2,
      "https://rickandmortyapi.com/graphql",
      expect.objectContaining({ variables: { page: 2 } }),
    );
  });
});
