import { ENDPOINTS } from '../config/api.js';
import { buildUrl, getJson } from './httpClient.js';

/**
 * Busca uma página de episódios.
 * Filtros aceitos pela API: name e episode (código, ex.: "S01E01" ou parte dele, "S01").
 * Documentação: https://rickandmortyapi.com/documentation/#filter-episodes
 */
export function fetchEpisodes({ page = 1, name, episode } = {}, signal) {
  const url = buildUrl(ENDPOINTS.episodes, { page, name, episode });
  return getJson(url, { signal });
}
