import { beforeEach, describe, expect, it, vi } from "vitest";
import { useEpisodeStore } from "./useEpisodeStore";

vi.mock("../api/episodeApi", () => ({
  fetchEpisodes: vi.fn(async () => []),
}));

describe("useEpisodeStore", () => {
  beforeEach(() => {
    localStorage.clear();
    useEpisodeStore.setState({
      episodes: [],
      selected: null,
      loading: false,
      search: "",
      favorites: [],
      watched: [],
    });
  });

  it("deve favoritar e desfavoritar episodio", () => {
    const { toggleFavorite } = useEpisodeStore.getState();

    toggleFavorite("1");
    expect(useEpisodeStore.getState().favorites).toEqual(["1"]);
    expect(localStorage.getItem("favs")).toBe('["1"]');

    toggleFavorite("1");
    expect(useEpisodeStore.getState().favorites).toEqual([]);
    expect(localStorage.getItem("favs")).toBe("[]");
  });

  it("deve marcar e desmarcar episodio como visto", () => {
    const { toggleWatched } = useEpisodeStore.getState();

    toggleWatched("7");
    expect(useEpisodeStore.getState().watched).toEqual(["7"]);
    expect(localStorage.getItem("watched")).toBe('["7"]');

    toggleWatched("7");
    expect(useEpisodeStore.getState().watched).toEqual([]);
    expect(localStorage.getItem("watched")).toBe("[]");
  });

  it("deve atualizar termo de busca", () => {
    useEpisodeStore.getState().setSearch("pilot");
    expect(useEpisodeStore.getState().search).toBe("pilot");
  });
});
