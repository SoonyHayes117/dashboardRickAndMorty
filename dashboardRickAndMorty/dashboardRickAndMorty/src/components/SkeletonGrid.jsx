import './Skeleton.css';

// Placeholders animados exibidos enquanto a API responde.
// variant: 'character' (com área de imagem) ou 'episode'.
export default function SkeletonGrid({ count = 8, variant = 'character' }) {
  return (
    <div className={`grid grid--${variant}`} role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Carregando dados da Rick and Morty API…</span>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={`skeleton-card skeleton-card--${variant}`} aria-hidden="true">
          {variant === 'character' && <div className="skeleton skeleton--media" />}
          <div className="skeleton-card__body">
            {variant === 'episode' && <div className="skeleton skeleton--chip" />}
            <div className="skeleton skeleton--title" />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line skeleton--short" />
          </div>
        </div>
      ))}
    </div>
  );
}
