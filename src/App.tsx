import { useEffect, useMemo, useState } from "react";
import { EpisodeModal } from "./components/EpisodeModal";
import { useEpisodeStore } from "./store/useEpisodeStore";

type EpisodeView = "all" | "favorites";

function App() {
  const [view, setView] = useState<EpisodeView>("all");

  const {
    episodes,
    fetch,
    loading,
    select,
    favorites,
    watched,
    search,
    setSearch,
    toggleFavorite,
    toggleWatched,
  } = useEpisodeStore();

  useEffect(() => {
    void fetch();
  }, [fetch]);

  const filtered = useMemo(
    () =>
      episodes.filter((episode) =>
        episode.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [episodes, search],
  );

  const favoriteEpisodes = useMemo(
    () => filtered.filter((episode) => favorites.includes(episode.id)),
    [favorites, filtered],
  );

  const visibleEpisodes = view === "favorites" ? favoriteEpisodes : filtered;

  return (
    <div className="app-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Catalogo Interativo</p>
          <h1>Episodios de Rick and Morty</h1>
          <p className="subtitle">
            Explore episodios, marque seus favoritos e abra detalhes completos
            com os personagens de cada capitulo.
          </p>
        </div>

        <label className="search-box" htmlFor="episode-search">
          <span>Buscar episodio</span>
          <input
            id="episode-search"
            placeholder="Ex.: Pilot"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </header>

      <div
        className="view-switcher"
        role="tablist"
        aria-label="Visualizacao de episodios"
      >
        <button
          type="button"
          className={view === "all" ? "switch-btn active" : "switch-btn"}
          onClick={() => setView("all")}
          role="tab"
          aria-selected={view === "all"}
        >
          Todos ({filtered.length})
        </button>
        <button
          type="button"
          className={view === "favorites" ? "switch-btn active" : "switch-btn"}
          onClick={() => setView("favorites")}
          role="tab"
          aria-selected={view === "favorites"}
        >
          Favoritos ({favoriteEpisodes.length})
        </button>
      </div>

      {loading ? (
        <p className="status-message">Carregando episodios...</p>
      ) : (
        <>
          <div className="table-wrap">
            <table className="episode-table">
              <thead>
                <tr>
                  <th>Numero</th>
                  <th>Nome</th>
                  <th>Data de estreia</th>
                  <th>Personagens</th>
                  <th>Acoes</th>
                </tr>
              </thead>
              <tbody>
                {visibleEpisodes.map((episode) => (
                  <tr key={episode.id} onClick={() => select(episode)}>
                    <td>{episode.episode}</td>
                    <td>
                      <span className="episode-name">{episode.name}</span>
                      {watched.includes(episode.id) && (
                        <span className="chip chip-success">Assistido</span>
                      )}
                    </td>
                    <td>{episode.air_date}</td>
                    <td>{episode.characters.length}</td>
                    <td onClick={(event) => event.stopPropagation()}>
                      <div className="actions">
                        <button
                          className="icon-button"
                          onClick={() => toggleFavorite(episode.id)}
                          aria-label="Favoritar episodio"
                        >
                          {favorites.includes(episode.id) ? "★" : "☆"}
                        </button>
                        <button
                          className="ghost-button"
                          onClick={() => toggleWatched(episode.id)}
                        >
                          {watched.includes(episode.id)
                            ? "Desmarcar"
                            : "Marcar visto"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="episode-cards">
            {visibleEpisodes.map((episode) => (
              <article
                key={episode.id}
                className="episode-card"
                onClick={() => select(episode)}
              >
                <div className="episode-card-top">
                  <strong>{episode.episode}</strong>
                  {watched.includes(episode.id) && (
                    <span className="chip chip-success">Assistido</span>
                  )}
                </div>
                <h2>{episode.name}</h2>
                <p>Exibicao: {episode.air_date}</p>
                <p>Personagens: {episode.characters.length}</p>
                <div
                  className="actions"
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    className="icon-button"
                    onClick={() => toggleFavorite(episode.id)}
                    aria-label="Favoritar episodio"
                  >
                    {favorites.includes(episode.id) ? "★" : "☆"}
                  </button>
                  <button
                    className="ghost-button"
                    onClick={() => toggleWatched(episode.id)}
                  >
                    {watched.includes(episode.id)
                      ? "Desmarcar"
                      : "Marcar visto"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {!loading && visibleEpisodes.length === 0 && (
        <p className="status-message">
          {view === "favorites"
            ? "Nenhum episodio favorito encontrado para a busca."
            : "Nenhum episodio encontrado para a busca."}
        </p>
      )}

      <EpisodeModal />
    </div>
  );
}

export default App;
