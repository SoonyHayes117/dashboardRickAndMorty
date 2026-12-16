import { useCallback, useEffect, useState } from 'react';

/**
 * Executa uma função de busca sempre que os parâmetros mudam e expõe o estado:
 * status: 'loading' | 'success' | 'error', data, error e retry().
 *
 * Cada nova busca cancela a anterior (AbortController), evitando que uma
 * resposta antiga sobrescreva a mais recente quando o usuário digita rápido.
 */
export function useApiResource(fetcher, params) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  // Serializar os parâmetros permite comparar objetos pelo conteúdo, não pela referência.
  const paramsKey = JSON.stringify(params);

  useEffect(() => {
    const controller = new AbortController();
    setState((previous) => ({ status: 'loading', data: previous.data, error: null }));

    fetcher(JSON.parse(paramsKey), controller.signal)
      .then((data) => setState({ status: 'success', data, error: null }))
      .catch((error) => {
        if (controller.signal.aborted) return;
        setState({ status: 'error', data: null, error });
      });

    return () => controller.abort();
  }, [fetcher, paramsKey, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { ...state, retry };
}
