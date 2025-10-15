import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { digimonService } from '../../services/digimon';
import { levelService } from '../../services/level';
import type { Digimon, Level } from '../../types';
import { DigimonGrid } from '../../components/digimon/DigimonCard';
import { SearchBar, FilterBar, SortBar } from '../../components/common/SearchAndFilter';
import { LoadingScreen } from '../../components/common/Loading';
import { ErrorScreen } from '../../components/common/ErrorStates';

export function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const {
    data: digimons,
    isLoading: isLoadingDigimons,
    error: digimonsError,
    refetch: refetchDigimons
  } = useQuery<Digimon[]>({
    queryKey: ['digimons'],
    queryFn: digimonService.getAll
  });

  const {
    data: levels,
    isLoading: isLoadingLevels
  } = useQuery<Level[]>({
    queryKey: ['levels'],
    queryFn: levelService.getAll
  });

  // Filter and sort logic
  const filteredAndSortedDigimons = useMemo(() => {
    if (!digimons) return [];

    let result = [...digimons];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (d) =>
          d.name.toLowerCase().includes(query) ||
          d.level.toLowerCase().includes(query) ||
          d.type?.toLowerCase().includes(query) ||
          d.attribute?.toLowerCase().includes(query)
      );
    }

    // Apply level filter
    if (selectedLevel) {
      result = result.filter((d) => d.level === selectedLevel);
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'level':
          return a.level.localeCompare(b.level);
        case 'id':
          return a.id - b.id;
        case 'id-desc':
          return b.id - a.id;
        default:
          return 0;
      }
    });

    return result;
  }, [digimons, searchQuery, selectedLevel, sortBy]);

  // Prepare level filter options
  const levelOptions = useMemo(() => {
    if (!levels) return [];
    return levels.map((level) => ({
      value: level.title,
      label: level.title,
      count: digimons?.filter((d) => d.level === level.title).length || 0
    }));
  }, [levels, digimons]);

  const sortOptions = [
    { value: 'name', label: 'Nome (A-Z)' },
    { value: 'name-desc', label: 'Nome (Z-A)' },
    { value: 'level', label: 'Nível' },
    { value: 'id', label: 'ID (Crescente)' },
    { value: 'id-desc', label: 'ID (Decrescente)' }
  ];

  if (isLoadingDigimons || isLoadingLevels) {
    return <LoadingScreen message="Carregando o mundo digital..." />;
  }

  if (digimonsError) {
    return (
      <ErrorScreen
        title="Erro ao carregar Digimons"
        message={(digimonsError as Error).message}
        onRetry={refetchDigimons}
        onBack={() => navigate('/')}
      />
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with Glassmorphism */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-secondary-500/10 to-purple-500/10 animate-gradient"></div>

        <div className="container mx-auto px-4 py-12 relative">
          {/* Header */}
          <div className="text-center mb-8 space-y-4 animate-fade-in">
            <h1 className="text-6xl md:text-7xl font-bold mb-4 text-glow">
              Digimon Digital World
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 animate-slide-up">
              Explore o universo com{' '}
              <span className="text-primary-400 font-bold">{digimons?.length || 0}</span>{' '}
              criaturas digitais
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto space-y-6 animate-slide-up">
            <SearchBar
              onSearch={setSearchQuery}
              placeholder="Buscar por nome, nível, tipo ou atributo..."
            />

            <div className="glass-card p-6 rounded-3xl space-y-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <FilterBar
                    options={levelOptions}
                    selectedValue={selectedLevel}
                    onSelect={setSelectedLevel}
                    label="Filtrar por Nível"
                  />
                </div>

                <SortBar options={sortOptions} selectedValue={sortBy} onSelect={setSortBy} />
              </div>

              {/* Results Count */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <p className="text-gray-400">
                  Mostrando{' '}
                  <span className="text-primary-400 font-semibold">
                    {filteredAndSortedDigimons.length}
                  </span>{' '}
                  de{' '}
                  <span className="text-gray-300 font-semibold">{digimons?.length || 0}</span>{' '}
                  Digimons
                </p>

                {(searchQuery || selectedLevel) && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedLevel('');
                    }}
                    className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Limpar filtros
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Digimons Grid */}
      <div className="container mx-auto px-4 py-12">
        {filteredAndSortedDigimons.length > 0 ? (
          <DigimonGrid
            digimons={filteredAndSortedDigimons}
            onDigimonClick={(id) => navigate(`/digimon/${id}`)}
          />
        ) : (
          <div className="glass-card p-12 rounded-3xl text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-500/10 border border-gray-500/30">
              <svg className="h-10 w-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-200 mb-2">Nenhum Digimon encontrado</h3>
              <p className="text-gray-400">
                Tente ajustar seus filtros ou buscar por outros termos
              </p>
            </div>

            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedLevel('');
              }}
              className="px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white font-semibold rounded-xl transition-all duration-300"
            >
              Limpar Filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
