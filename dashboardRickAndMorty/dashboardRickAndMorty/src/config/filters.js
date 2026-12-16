// Opções dos filtros. Os valores ("value") são exatamente os aceitos pela API;
// os rótulos ("label") são o que aparece na interface.

export const STATUS_OPTIONS = [
  { value: '', label: 'Todos os status' },
  { value: 'alive', label: 'Vivo' },
  { value: 'dead', label: 'Morto' },
  { value: 'unknown', label: 'Desconhecido' },
];

export const GENDER_OPTIONS = [
  { value: '', label: 'Todos os gêneros' },
  { value: 'female', label: 'Feminino' },
  { value: 'male', label: 'Masculino' },
  { value: 'genderless', label: 'Sem gênero' },
  { value: 'unknown', label: 'Desconhecido' },
];

export const SPECIES_OPTIONS = [
  { value: '', label: 'Todas as espécies' },
  { value: 'Human', label: 'Humano' },
  { value: 'Alien', label: 'Alienígena' },
  { value: 'Humanoid', label: 'Humanoide' },
  { value: 'Robot', label: 'Robô' },
  { value: 'Animal', label: 'Animal' },
  { value: 'Mythological Creature', label: 'Criatura mitológica' },
  { value: 'Cronenberg', label: 'Cronenberg' },
  { value: 'Poopybutthole', label: 'Poopybutthole' },
  { value: 'Disease', label: 'Doença' },
  { value: 'unknown', label: 'Desconhecida' },
];

// A API possui 51 episódios distribuídos em 5 temporadas (S01 a S05).
// O filtro usa o parâmetro "episode", que aceita parte do código (ex.: "S02").
export const SEASON_OPTIONS = [
  { value: '', label: 'Todas as temporadas' },
  { value: 'S01', label: 'Temporada 1' },
  { value: 'S02', label: 'Temporada 2' },
  { value: 'S03', label: 'Temporada 3' },
  { value: 'S04', label: 'Temporada 4' },
  { value: 'S05', label: 'Temporada 5' },
];
