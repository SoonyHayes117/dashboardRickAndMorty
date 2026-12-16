import { ENDPOINTS } from '../config/api.js';
import { buildUrl, getJson } from './httpClient.js';

/**
 * Busca uma página de personagens.
 * Filtros aceitos pela API: name, status, species, type, gender.
 * Documentação: https://rickandmortyapi.com/documentation/#filter-characters
 */
export function fetchCharacters({ page = 1, name, status, species, gender } = {}, signal) {
  const url = buildUrl(ENDPOINTS.characters, { page, name, status, species, gender });
  return getJson(url, { signal });
}
