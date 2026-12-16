import { useCallback } from 'react';
import { Users } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import FilterBar from '../components/FilterBar.jsx';
import SearchInput from '../components/SearchInput.jsx';
import SelectFilter from '../components/SelectFilter.jsx';
import ResourceView from '../components/ResourceView.jsx';
import CharacterCard from '../components/CharacterCard.jsx';
import { useApiResource } from '../hooks/useApiResource.js';
import { useUrlFilters } from '../hooks/useUrlFilters.js';
import { fetchCharacters } from '../services/characterService.js';
import { GENDER_OPTIONS, SPECIES_OPTIONS, STATUS_OPTIONS } from '../config/filters.js';

const FILTER_KEYS = ['name', 'status', 'species', 'gender'];

export default function CharactersPage() {
  const { filters, page, setFilter, setPage, clearFilters, hasActiveFilters } = useUrlFilters(FILTER_KEYS);
  const { status, data, error, retry } = useApiResource(fetchCharacters, { page, ...filters });

  const goToPage = useCallback(
    (newPage) => {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setPage],
  );

  return (
    <>
      <PageHeader
        icon={Users}
        eyebrow="Cidadela de dados"
        title="Personagens"
        description="Explore os habitantes do multiverso: busque pelo nome e combine filtros de status, espécie e gênero."
        total={status === 'success' ? data.info.count : undefined}
        totalLabel="personagens encontrados"
      />

      <FilterBar onClear={clearFilters} canClear={hasActiveFilters}>
        <SearchInput
          label="Buscar por nome"
          placeholder="Ex.: Rick, Morty, Birdperson…"
          value={filters.name}
          onChange={(value) => setFilter('name', value)}
        />
        <SelectFilter
          label="Status"
          value={filters.status}
          options={STATUS_OPTIONS}
          onChange={(value) => setFilter('status', value)}
        />
        <SelectFilter
          label="Espécie"
          value={filters.species}
          options={SPECIES_OPTIONS}
          onChange={(value) => setFilter('species', value)}
        />
        <SelectFilter
          label="Gênero"
          value={filters.gender}
          options={GENDER_OPTIONS}
          onChange={(value) => setFilter('gender', value)}
        />
      </FilterBar>

      <ResourceView
        variant="character"
        status={status}
        data={data}
        error={error}
        retry={retry}
        page={page}
        onPageChange={goToPage}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
        emptyText="Nenhum personagem corresponde à busca. Tente outro nome ou remova alguns filtros."
        renderItem={(character) => <CharacterCard key={character.id} character={character} />}
      />
    </>
  );
}
