import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import SkeletonGrid from './SkeletonGrid.jsx';
import StateMessage from './StateMessage.jsx';
import Pagination from './Pagination.jsx';

/**
 * Decide o que mostrar a partir do estado da requisição:
 * carregando → skeleton | erro → mensagem com "Tentar novamente" |
 * vazio → mensagem com ação para limpar filtros | sucesso → grade + paginação.
 *
 * É usado pelas duas telas para manter o mesmo comportamento e visual.
 */
export default function ResourceView({
  status,
  data,
  error,
  retry,
  page,
  onPageChange,
  onClearFilters,
  hasActiveFilters,
  variant,
  emptyText,
  renderItem,
}) {
  if (status === 'loading') return <SkeletonGrid variant={variant} count={variant === 'episode' ? 9 : 8} />;

  if (status === 'error') {
    const isNetwork = error?.kind === 'network' || error?.kind === 'timeout';
    return (
      <StateMessage
        variant={isNetwork ? 'network' : 'error'}
        title={isNetwork ? 'Sem sinal do multiverso' : 'Algo deu errado na consulta'}
        description={`${error?.message ?? 'Erro desconhecido.'} ${
          isNetwork ? 'Verifique sua conexão com a internet e tente novamente.' : 'Tente novamente em instantes.'
        }`}
        action={{ label: 'Tentar novamente', icon: RotateCcw, onClick: retry }}
      />
    );
  }

  const results = data?.results ?? [];
  const info = data?.info ?? {};

  if (results.length === 0) {
    // Página fora do intervalo (ex.: ?page=999) também cai aqui, pois a API responde 404.
    if (page > 1 && !hasActiveFilters) {
      return (
        <StateMessage
          variant="notFound"
          title="Esta página não existe nesta dimensão"
          description={`A página ${page} não foi encontrada na API.`}
          action={{ label: 'Voltar para a página 1', onClick: () => onPageChange(1) }}
        />
      );
    }
    return (
      <StateMessage
        variant="empty"
        title="Nenhum resultado encontrado"
        description={emptyText}
        action={
          hasActiveFilters ? { label: 'Limpar filtros', icon: SlidersHorizontal, onClick: onClearFilters } : undefined
        }
      />
    );
  }

  return (
    <>
      <p className="results-summary" aria-live="polite">
        Página <strong>{page}</strong> de <strong>{info.pages}</strong> · {results.length} itens nesta página
      </p>
      <div className={`grid grid--${variant}`}>{results.map(renderItem)}</div>
      <Pagination
        page={page}
        totalPages={info.pages}
        hasPrev={Boolean(info.prev)}
        hasNext={Boolean(info.next)}
        onChange={onPageChange}
      />
    </>
  );
}
