import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getPageRange } from '../utils/pagination.js';
import './Pagination.css';

/**
 * Paginação baseada no "info" da API: totalPages vem de info.pages, e os botões
 * anterior/próxima ficam desabilitados quando info.prev/info.next são null.
 */
export default function Pagination({ page, totalPages, hasPrev, hasNext, onChange, disabled }) {
  if (!totalPages || totalPages <= 1) return null;

  const items = getPageRange(page, totalPages);

  return (
    <nav className="pagination" aria-label="Paginação">
      <button
        type="button"
        className="pagination__arrow"
        onClick={() => onChange(page - 1)}
        disabled={disabled || !hasPrev}
        aria-label="Página anterior"
      >
        <ChevronLeft size={18} aria-hidden="true" />
        <span className="pagination__arrow-text">Anterior</span>
      </button>

      <ol className="pagination__pages">
        {items.map((item) =>
          typeof item === 'number' ? (
            <li key={item}>
              <button
                type="button"
                className={`pagination__page${item === page ? ' is-current' : ''}`}
                onClick={() => onChange(item)}
                disabled={disabled}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`Página ${item}`}
              >
                {item}
              </button>
            </li>
          ) : (
            <li key={item} className="pagination__ellipsis" aria-hidden="true">
              …
            </li>
          ),
        )}
      </ol>

      <span className="pagination__compact" aria-hidden="true">
        {page} / {totalPages}
      </span>

      <button
        type="button"
        className="pagination__arrow"
        onClick={() => onChange(page + 1)}
        disabled={disabled || !hasNext}
        aria-label="Próxima página"
      >
        <span className="pagination__arrow-text">Próxima</span>
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </nav>
  );
}
