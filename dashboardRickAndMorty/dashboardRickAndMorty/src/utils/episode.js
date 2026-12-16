/**
 * Extrai temporada e número do código no formato da API ("S01E11").
 * Retorna null nos campos quando o código não segue o padrão.
 */
export function parseEpisodeCode(code) {
  const match = /^S(\d+)E(\d+)$/i.exec(String(code ?? '').trim());
  if (!match) return { season: null, episode: null };
  return { season: Number(match[1]), episode: Number(match[2]) };
}
