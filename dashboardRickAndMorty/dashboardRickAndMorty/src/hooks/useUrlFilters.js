import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * Guarda filtros e página na URL (?page=2&status=alive).
 * Vantagens: o botão "voltar" do navegador funciona, a página pode ser
 * recarregada sem perder a busca e o link pode ser compartilhado.
 *
 * @param {string[]} filterKeys nomes dos filtros usados pela tela
 */
export function useUrlFilters(filterKeys) {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(() => {
    const values = {};
    filterKeys.forEach((key) => {
      values[key] = searchParams.get(key) ?? '';
    });
    return values;
  }, [filterKeys, searchParams]);

  const parsedPage = Number.parseInt(searchParams.get('page') ?? '1', 10);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  // Alterar um filtro volta para a página 1, pois o total de páginas muda.
  const setFilter = useCallback(
    (key, value) => {
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        if (value) next.set(key, value);
        else next.delete(key);
        next.delete('page');
        return next;
      });
    },
    [setSearchParams],
  );

  const setPage = useCallback(
    (newPage) => {
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        if (newPage > 1) next.set('page', String(newPage));
        else next.delete('page');
        return next;
      });
    },
    [setSearchParams],
  );

  const clearFilters = useCallback(() => setSearchParams(new URLSearchParams()), [setSearchParams]);

  const hasActiveFilters = filterKeys.some((key) => filters[key]);

  return { filters, page, setFilter, setPage, clearFilters, hasActiveFilters };
}
