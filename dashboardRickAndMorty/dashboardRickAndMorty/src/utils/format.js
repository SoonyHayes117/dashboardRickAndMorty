// Traduções dos valores que a API devolve em inglês.
const STATUS_LABELS = { alive: 'Vivo', dead: 'Morto', unknown: 'Desconhecido' };
const GENDER_LABELS = { female: 'Feminino', male: 'Masculino', genderless: 'Sem gênero', unknown: 'Desconhecido' };
const SPECIES_LABELS = {
  human: 'Humano',
  alien: 'Alienígena',
  humanoid: 'Humanoide',
  robot: 'Robô',
  animal: 'Animal',
  'mythological creature': 'Criatura mitológica',
  disease: 'Doença',
  unknown: 'Desconhecida',
};

const normalize = (value) => String(value ?? '').trim().toLowerCase();

// Chave usada nas classes CSS do indicador de status.
export function statusKey(status) {
  const key = normalize(status);
  return key in STATUS_LABELS ? key : 'unknown';
}

export const formatStatus = (status) => STATUS_LABELS[statusKey(status)];
export const formatGender = (gender) => GENDER_LABELS[normalize(gender)] ?? gender ?? 'Desconhecido';
export const formatSpecies = (species) => SPECIES_LABELS[normalize(species)] ?? species ?? 'Desconhecida';

// Origem/localização: a API usa "unknown" quando não há informação.
export function formatPlace(place) {
  const name = place?.name;
  if (!name || normalize(name) === 'unknown') return 'Não informada';
  return name;
}

// A API envia datas como "December 2, 2013". Exibimos no formato brasileiro.
const dateFormatter = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

export function formatAirDate(airDate) {
  const date = new Date(airDate);
  if (!airDate || Number.isNaN(date.getTime())) return airDate || 'Data não informada';
  return dateFormatter.format(date);
}

export const formatNumber = (value) => new Intl.NumberFormat('pt-BR').format(value ?? 0);
