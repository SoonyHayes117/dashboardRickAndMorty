import { formatStatus, statusKey } from '../utils/format.js';
import './StatusBadge.css';

// Indicador colorido de status: verde (vivo), vermelho (morto), cinza (desconhecido).
export default function StatusBadge({ status }) {
  const key = statusKey(status);
  return (
    <span className={`status-badge status-badge--${key}`}>
      <span className="status-badge__dot" aria-hidden="true" />
      {formatStatus(status)}
    </span>
  );
}
