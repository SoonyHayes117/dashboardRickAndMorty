import { RotateCcw } from 'lucide-react';
import './FilterBar.css';

// Agrupa os campos de busca e filtro e oferece o botão "Limpar filtros".
export default function FilterBar({ children, onClear, canClear }) {
  return (
    <section className="filter-bar" aria-label="Busca e filtros">
      <div className="filter-bar__fields">{children}</div>
      <button type="button" className="button button--ghost" onClick={onClear} disabled={!canClear}>
        <RotateCcw size={16} aria-hidden="true" />
        Limpar filtros
      </button>
    </section>
  );
}
