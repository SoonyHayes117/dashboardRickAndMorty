import { CalendarDays, Users } from 'lucide-react';
import { parseEpisodeCode } from '../utils/episode.js';
import { formatAirDate } from '../utils/format.js';
import './EpisodeCard.css';

// Card de um episódio: código, nome, data de exibição, temporada e número
// (os dois últimos extraídos do código "SxxEyy" fornecido pela API).
export default function EpisodeCard({ episode }) {
  const { name, air_date: airDate, episode: code, characters } = episode;
  const { season, episode: number } = parseEpisodeCode(code);
  const characterCount = characters?.length ?? 0;

  return (
    <article className="episode-card" data-season={season ?? 'unknown'}>
      <div className="episode-card__top">
        <span className="episode-card__code">{code}</span>
        <span className="episode-card__season">
          {season ? `Temporada ${season}` : 'Temporada não informada'}
        </span>
      </div>

      <h2 className="episode-card__name">{name}</h2>

      <dl className="episode-card__meta">
        <div>
          <dt>Temporada</dt>
          <dd>{season ?? '—'}</dd>
        </div>
        <div>
          <dt>Episódio</dt>
          <dd>{number ?? '—'}</dd>
        </div>
        <div className="episode-card__meta-wide">
          <dt>
            <CalendarDays size={14} aria-hidden="true" /> Exibição
          </dt>
          <dd>{formatAirDate(airDate)}</dd>
        </div>
      </dl>

      <p className="episode-card__footer">
        <Users size={14} aria-hidden="true" />
        {characterCount} {characterCount === 1 ? 'personagem' : 'personagens'} no episódio
      </p>
    </article>
  );
}
