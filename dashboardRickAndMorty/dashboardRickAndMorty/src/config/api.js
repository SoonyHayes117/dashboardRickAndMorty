// Configurações centrais da integração com a Rick and Morty API.
export const API_BASE_URL = 'https://rickandmortyapi.com/api';

export const ENDPOINTS = {
  characters: `${API_BASE_URL}/character`,
  episodes: `${API_BASE_URL}/episode`,
};

// Tempo máximo de espera por uma resposta antes de considerar falha.
export const REQUEST_TIMEOUT_MS = 10000;

// Atraso aplicado aos campos de busca para não disparar uma requisição a cada tecla.
export const SEARCH_DEBOUNCE_MS = 400;
