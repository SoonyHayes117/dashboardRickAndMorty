import { useCallback } from 'react';
import { Clapperboard } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import FilterBar from '../components/FilterBar.jsx';
import SearchInput from '../components/SearchInput.jsx';
import SelectFilter from '../components/SelectFilter.jsx';
import ResourceView from '../components/ResourceView.jsx';
import EpisodeCard from '../components/EpisodeCard.jsx';
import { useApiResource } from '../hooks/useApiResource.js';
import { useUrlFilters } from '../hooks/useUrlFilters.js';
import { fetchEpisodes } from '../services/episodeService.js';
import { SEASON_OPTIONS } from '../config/filters.js';

const FILTER_KEYS = ['name', 'episode'];

export default function EpisodesPage() {
  const { filters, page, setFilter, setPage, clearFilters, hasActiveFilters } = useUrlFilters(FILTER_KEYS);
  const { status, data, error, retry } = useApiResource(fetchEpisodes, { page, ...filters });

  const goToPage = useCallback(
    (newPage) => {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setPage],
  );

  // O filtro de temporada e a busca por código usam o mesmo parâmetro da API ("episode").
  // Se o código digitado não for uma temporada da lista, o select mostra "Todas".
  const seasonValue = SEASON_OPTIONS.some((option) => option.value === filters.episode) ? filters.episode : '';

  return (
    <>
      <PageHeader
        icon={Clapperboard}
        eyebrow="Guia de episódios"
        title="Episódios"
        description="Consulte os episódios da série por nome, código (ex.: S03E07) ou temporada."
        total={status === 'success' ? data.info.count : undefined}
        totalLabel="episódios encontrados"
      />

      <FilterBar onClear={clearFilters} canClear={hasActiveFilters}>
        <SearchInput
          label="Buscar por nome"
          placeholder="Ex.: Pickle Rick, Pilot…"
          value={filters.name}
          onChange={(value) => setFilter('name', value)}
        />
        <SearchInput
          label="Código do episódio"
          placeholder="Ex.: S01E01 ou S02"
          value={filters.episode}
          onChange={(value) => setFilter('episode', value.toUpperCase())}
        />
        <SelectFilter
          label="Temporada"
          value={seasonValue}
          options={SEASON_OPTIONS}
          onChange={(value) => setFilter('episode', value)}
        />
      </FilterBar>

      <ResourceView
        variant="episode"
        status={status}
        data={data}
        error={error}
        retry={retry}
        page={page}
        onPageChange={goToPage}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
        emptyText="Nenhum episódio corresponde à busca. Confira o nome ou use um código como S01E01."
        renderItem={(episode) => <EpisodeCard key={episode.id} episode={episode} />}
      />
    </>
  );
}
