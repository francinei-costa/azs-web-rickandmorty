import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import App from "./App";
import { useEpisodeStore } from "./store/useEpisodeStore";

vi.mock("./store/useEpisodeStore", () => ({
  useEpisodeStore: vi.fn(),
}));

vi.mock("./components/EpisodeModal", () => ({
  EpisodeModal: () => null,
}));

const mockedUseEpisodeStore = vi.mocked(useEpisodeStore);

const baseStore = {
  episodes: [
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
    {
      id: "2",
      episode: "S01E02",
      name: "Lawnmower Dog",
      air_date: "December 9, 2013",
      characters: [],
    },
  ],
  fetch: vi.fn(async () => undefined),
  loading: false,
  select: vi.fn(),
  favorites: ["1"],
  watched: [],
  search: "",
  setSearch: vi.fn(),
  toggleFavorite: vi.fn(),
  toggleWatched: vi.fn(),
};

describe("App", () => {
  it("deve renderizar episodios e contador de personagens", () => {
    mockedUseEpisodeStore.mockReturnValue(baseStore);

    render(<App />);

    expect(screen.getAllByText("Pilot").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Lawnmower Dog").length).toBeGreaterThan(0);
    expect(screen.getByText("Todos (2)")).toBeInTheDocument();
    expect(screen.getByText("Favoritos (1)")).toBeInTheDocument();
  });

  it("deve chamar setSearch ao digitar na busca", async () => {
    const user = userEvent.setup();
    const setSearch = vi.fn();
    mockedUseEpisodeStore.mockReturnValue({
      ...baseStore,
      setSearch,
    });

    render(<App />);
    const input = screen.getByLabelText("Buscar episodio");
    await user.type(input, "pil");

    expect(setSearch).toHaveBeenCalled();
  });
});
