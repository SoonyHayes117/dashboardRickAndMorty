import { formatNumber } from '../utils/format.js';
import './PageHeader.css';

// Título da tela com descrição e contador de resultados vindo da API.
export default function PageHeader({ icon: Icon, eyebrow, title, description, total, totalLabel }) {
  return (
    <header className="page-header">
      <div>
        <p className="page-header__eyebrow">
          {Icon && <Icon size={16} aria-hidden="true" />}
          {eyebrow}
        </p>
        <h1 className="page-header__title">{title}</h1>
        <p className="page-header__description">{description}</p>
      </div>

      {typeof total === 'number' && (
        <div className="page-header__stat" aria-live="polite">
          <span className="page-header__stat-value">{formatNumber(total)}</span>
          <span className="page-header__stat-label">{totalLabel}</span>
        </div>
      )}
    </header>
  );
}
