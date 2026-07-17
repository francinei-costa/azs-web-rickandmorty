import { useEpisodeStore } from "../store/useEpisodeStore";

export const EpisodeModal = () => {
  const { selected, select } = useEpisodeStore();
  if (!selected) return null;

  return (
    <div className="modal-overlay" onClick={() => select(null)}>
      <div className="episode-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => select(null)}>
          Fechar
        </button>

        <header className="episode-modal-header">
          <p className="episode-badge">{selected.episode}</p>
          <h2>{selected.name}</h2>
          <p className="episode-air-date">Foi ao ar em {selected.air_date}</p>
        </header>

        <section className="characters-section">
          <div className="characters-headline">
            <h3>Personagens do episódio</h3>
            <span>{selected.characters.length} no total</span>
          </div>

          <div className="characters-grid">
            {selected.characters.map((c) => (
              <article key={c.id} className="character-tile">
                <img src={c.image} alt={c.name} loading="lazy" />
                <div className="character-copy">
                  <h4>{c.name}</h4>
                  <p>
                    <strong>Espécie:</strong> {c.species}
                  </p>
                  <p>
                    <strong>Status:</strong> {c.status}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
