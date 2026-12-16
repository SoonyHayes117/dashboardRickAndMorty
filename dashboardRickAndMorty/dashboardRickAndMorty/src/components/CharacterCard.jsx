import { Dna, Globe, MapPin, Tv, UserRound } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import { formatGender, formatPlace, formatSpecies, statusKey } from '../utils/format.js';
import './CharacterCard.css';

// Card de um personagem com os campos exigidos: imagem, nome, status,
// espécie, gênero, origem e localização atual.
export default function CharacterCard({ character }) {
  const { name, image, status, species, type, gender, origin, location, episode } = character;
  const episodeCount = episode?.length ?? 0;

  return (
    <article className={`character-card character-card--${statusKey(status)}`}>
      <div className="character-card__media">
        <img src={image} alt={`Retrato de ${name}`} loading="lazy" width="300" height="300" />
        <div className="character-card__badge">
          <StatusBadge status={status} />
        </div>
      </div>

      <div className="character-card__body">
        <h2 className="character-card__name" title={name}>
          {name}
        </h2>
        {type && <p className="character-card__type">{type}</p>}

        <ul className="character-card__tags" aria-label="Características">
          <li className="tag">
            <Dna size={14} aria-hidden="true" />
            <span className="sr-only">Espécie:</span>
            {formatSpecies(species)}
          </li>
          <li className="tag">
            <UserRound size={14} aria-hidden="true" />
            <span className="sr-only">Gênero:</span>
            {formatGender(gender)}
          </li>
        </ul>

        <dl className="character-card__details">
          <div className="detail">
            <dt>
              <Globe size={14} aria-hidden="true" /> Origem
            </dt>
            <dd title={formatPlace(origin)}>{formatPlace(origin)}</dd>
          </div>
          <div className="detail">
            <dt>
              <MapPin size={14} aria-hidden="true" /> Localização atual
            </dt>
            <dd title={formatPlace(location)}>{formatPlace(location)}</dd>
          </div>
        </dl>

        <p className="character-card__footer">
          <Tv size={14} aria-hidden="true" />
          Aparece em {episodeCount} {episodeCount === 1 ? 'episódio' : 'episódios'}
        </p>
      </div>
    </article>
  );
}
