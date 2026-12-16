import { Ghost, Orbit, TriangleAlert, WifiOff } from 'lucide-react';
import './StateMessage.css';

const ICONS = {
  empty: Ghost,
  error: TriangleAlert,
  network: WifiOff,
  notFound: Orbit,
};

/**
 * Mensagem de estado (vazio, erro, página inexistente) com ação opcional.
 * Garante que a interface nunca fique "em branco" sem explicação.
 */
export default function StateMessage({ variant = 'empty', title, description, action }) {
  const Icon = ICONS[variant] ?? Ghost;
  const isError = variant === 'error' || variant === 'network';

  return (
    <div className={`state-message state-message--${isError ? 'error' : 'neutral'}`} role={isError ? 'alert' : 'status'}>
      <div className="state-message__icon">
        <Icon size={36} aria-hidden="true" />
      </div>
      <h2 className="state-message__title">{title}</h2>
      {description && <p className="state-message__description">{description}</p>}
      {action && (
        <button type="button" className="button button--primary" onClick={action.onClick}>
          {action.icon && <action.icon size={16} aria-hidden="true" />}
          {action.label}
        </button>
      )}
    </div>
  );
}
