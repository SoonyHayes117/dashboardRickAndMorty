/**
 * Gera a sequência de botões da paginação, com reticências quando há muitas páginas.
 * Ex.: getPageRange(7, 42) → [1, '…', 6, 7, 8, '…', 42]
 */
export function getPageRange(current, total, siblings = 1) {
  if (total <= 0) return [];
  const totalButtons = siblings * 2 + 5; // primeira, última, atual, vizinhas e 2 reticências
  if (total <= totalButtons) return Array.from({ length: total }, (_, i) => i + 1);

  const start = Math.max(current - siblings, 2);
  const end = Math.min(current + siblings, total - 1);
  const range = [1];

  if (start > 2) range.push('start-ellipsis');
  for (let page = start; page <= end; page += 1) range.push(page);
  if (end < total - 1) range.push('end-ellipsis');

  range.push(total);
  return range;
}
