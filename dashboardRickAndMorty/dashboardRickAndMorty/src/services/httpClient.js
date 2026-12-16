import { REQUEST_TIMEOUT_MS } from '../config/api.js';

// Erro padronizado da aplicação. "kind" permite à interface escolher a mensagem certa.
export class ApiError extends Error {
  constructor(message, { kind, status } = {}) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind; // 'network' | 'timeout' | 'http' | 'rate-limit' | 'invalid-response'
    this.status = status;
  }
}

// Monta a URL com os parâmetros, ignorando os vazios.
export function buildUrl(baseUrl, params = {}) {
  const url = new URL(baseUrl);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      url.searchParams.set(key, String(value).trim());
    }
  });
  return url.toString();
}

// Resposta vazia no mesmo formato que a API usa para listas paginadas.
const EMPTY_PAGE = { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };

/**
 * Faz um GET e devolve o JSON.
 * - 404 da API em listas significa "nenhum resultado" (ex.: busca sem correspondência),
 *   então é convertido em uma página vazia em vez de erro.
 * - Falhas de rede, timeout, limite de requisições e outros status viram ApiError.
 * - "signal" permite cancelar a requisição quando o usuário muda de filtro/página.
 */
export async function getJson(url, { signal } = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(new DOMException('timeout', 'TimeoutError')), REQUEST_TIMEOUT_MS);
  const onExternalAbort = () => controller.abort(signal.reason);
  signal?.addEventListener('abort', onExternalAbort);

  try {
    let response;
    try {
      response = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
    } catch (error) {
      if (signal?.aborted) throw error; // cancelamento intencional: a interface ignora
      if (controller.signal.reason?.name === 'TimeoutError') {
        throw new ApiError('A API demorou demais para responder.', { kind: 'timeout' });
      }
      throw new ApiError('Não foi possível conectar à Rick and Morty API.', { kind: 'network' });
    }

    if (response.status === 404) return EMPTY_PAGE;
    if (response.status === 429) {
      throw new ApiError('Muitas requisições em pouco tempo. Aguarde alguns segundos.', {
        kind: 'rate-limit',
        status: 429,
      });
    }
    if (!response.ok) {
      throw new ApiError(`A API respondeu com erro (HTTP ${response.status}).`, {
        kind: 'http',
        status: response.status,
      });
    }

    try {
      return await response.json();
    } catch {
      throw new ApiError('A resposta da API não está em um formato JSON válido.', { kind: 'invalid-response' });
    }
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', onExternalAbort);
  }
}
