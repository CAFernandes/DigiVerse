import { useQuery } from '@tanstack/react-query';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { digimonService } from '../../services/digimon';
import type { DigimonDetails } from '../../types';
import { LoadingScreen } from '../../components/common/Loading';
import { ErrorScreen } from '../../components/common/ErrorStates';
import { Badge } from '../../components/common/UIComponents';
import { SEO } from '../../components/common/SEO';

export function DigimonDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    data: digimon,
    isLoading,
    error,
    refetch
  } = useQuery<DigimonDetails>({
    queryKey: ['digimon', id],
    queryFn: () => digimonService.getById(Number(id)),
    enabled: !!id
  });

  if (isLoading) {
    return <LoadingScreen message="Carregando dados do Digimon..." />;
  }

  if (error || !digimon) {
    return (
      <ErrorScreen
        title="Erro ao carregar Digimon"
        message={error ? (error as Error).message : 'Digimon não encontrado'}
        onRetry={refetch}
        onBack={() => navigate('/')}
      />
    );
  }

  // Prepare SEO data
  const seoTitle = `${digimon.name} - ${digimon.level}`;
  const seoDescription = `Conheça ${digimon.name}, um Digimon de nível ${digimon.level}${digimon.type ? ` do tipo ${digimon.type}` : ''}${digimon.attribute ? ` com atributo ${digimon.attribute}` : ''}. Descubra suas evoluções, características e muito mais!`;
  const seoKeywords = [
    'digimon',
    digimon.name.toLowerCase(),
    digimon.level.toLowerCase(),
    ...(digimon.type ? [digimon.type.toLowerCase()] : []),
    ...(digimon.attribute ? [digimon.attribute.toLowerCase()] : []),
    'evolução',
    'digievolução',
    ...(digimon.digievolutions?.map(d => d.name.toLowerCase()) || [])
  ];

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={digimon.image}
        url={`/digimon/${id}`}
        type="article"
        keywords={seoKeywords}
      />
      <div className="min-h-screen pb-12">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center text-primary-400 hover:text-primary-300 mb-8 group glass-card px-4 py-2 rounded-xl transition-all hover:shadow-neon"
        >
          <svg
            className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Voltar para home
        </Link>

        {/* Main Card */}
        <div className="glass-card rounded-3xl overflow-hidden animate-fade-in">
          <div className="grid lg:grid-cols-2 gap-8 p-8">
            {/* Image Section */}
            <div className="relative">
              <div className="sticky top-8">
                <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-primary-500/20 via-secondary-500/20 to-purple-500/20 p-8 relative group">
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl animate-float"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

                  <img
                    src={digimon.image}
                    alt={digimon.name}
                    className="relative z-10 w-full h-full object-contain animate-float"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://placehold.co/500/transparent/581c87?font=roboto&text=No+Image';
                    }}
                  />

                  {/* Corner decorations */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary-500/50 rounded-tl-lg"></div>
                  <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary-500/50 rounded-tr-lg"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-secondary-500/50 rounded-bl-lg"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-secondary-500/50 rounded-br-lg"></div>
                </div>
              </div>
            </div>

            {/* Info Section */}
            <div className="space-y-8">
              {/* Header */}
              <div className="space-y-4 animate-slide-down">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-5xl font-bold mb-2 text-glow">{digimon.name}</h1>
                    <p className="text-gray-400 text-lg flex items-center">
                      <span className="mr-2">ID:</span>
                      <span className="glass px-3 py-1 rounded-full text-primary-400 font-mono">
                        #{String(digimon.id).padStart(3, '0')}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-3">
                  <Badge variant="primary" size="lg">
                    📊 {digimon.level}
                  </Badge>
                  {digimon.type && (
                    <Badge variant="secondary" size="lg">
                      🎭 {digimon.type}
                    </Badge>
                  )}
                  {digimon.attribute && (
                    <Badge variant="info" size="lg">
                      ⚡ {digimon.attribute}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent"></div>

              {/* Description */}
              {digimon.description && (
                <div className="glass-dark p-6 rounded-2xl animate-slide-up">
                  <h3 className="text-sm text-gray-400 uppercase tracking-wide mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Descrição
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{digimon.description}</p>
                </div>
              )}

              {/* Stats/Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                {digimon.levelId && (
                  <div className="glass-dark p-4 rounded-xl">
                    <p className="text-gray-400 text-sm mb-1">Nível ID</p>
                    <p className="text-2xl font-bold text-primary-400">{digimon.levelId}</p>
                  </div>
                )}
                {digimon.typeId && (
                  <div className="glass-dark p-4 rounded-xl">
                    <p className="text-gray-400 text-sm mb-1">Tipo ID</p>
                    <p className="text-2xl font-bold text-secondary-400">{digimon.typeId}</p>
                  </div>
                )}
                {digimon.attributeId && (
                  <div className="glass-dark p-4 rounded-xl">
                    <p className="text-gray-400 text-sm mb-1">Atributo ID</p>
                    <p className="text-2xl font-bold text-purple-400">{digimon.attributeId}</p>
                  </div>
                )}
                <div className="glass-dark p-4 rounded-xl">
                  <p className="text-gray-400 text-sm mb-1">Evoluções</p>
                  <p className="text-2xl font-bold text-cyan-400">
                    {(digimon.digievolutions?.length || 0) + (digimon.degeevolutions?.length || 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Evolution Section */}
          {(digimon.digievolutions && digimon.digievolutions.length > 0) ||
          (digimon.degeevolutions && digimon.degeevolutions.length > 0) ? (
            <div className="border-t border-white/10 p-8 space-y-8">
              {digimon.digievolutions && digimon.digievolutions.length > 0 && (
                <div className="animate-slide-up">
                  <div className="flex items-center mb-6">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-primary-500/50"></div>
                    <h2 className="text-3xl font-bold mx-6 text-primary-400 flex items-center">
                      <svg className="w-8 h-8 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      Digievolui para
                    </h2>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-primary-500/50"></div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {digimon.digievolutions.map((evo, index) => (
                      <Link
                        key={evo.id}
                        to={`/digimon/${evo.id}`}
                        className="glass-card p-4 rounded-2xl hover:scale-105 hover:shadow-neon transition-all duration-300 group"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="aspect-square mb-3 overflow-hidden rounded-xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 relative">
                          <img
                            src={evo.image}
                            alt={evo.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = 'https://placehold.co/200/transparent/581c87?font=roboto&text=No+Image';
                            }}
                          />
                        </div>
                        <p className="text-sm font-semibold text-center text-white group-hover:text-glow transition-all">
                          {evo.name}
                        </p>
                        <p className="text-xs text-gray-400 text-center mt-1">{evo.level}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {digimon.degeevolutions && digimon.degeevolutions.length > 0 && (
                <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                  <div className="flex items-center mb-6">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-secondary-500/50"></div>
                    <h2 className="text-3xl font-bold mx-6 text-secondary-400 flex items-center">
                      <svg className="w-8 h-8 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                      </svg>
                      Degeevolui de
                    </h2>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-secondary-500/50"></div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {digimon.degeevolutions.map((devo, index) => (
                      <Link
                        key={devo.id}
                        to={`/digimon/${devo.id}`}
                        className="glass-card p-4 rounded-2xl hover:scale-105 hover:shadow-neon-purple transition-all duration-300 group"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="aspect-square mb-3 overflow-hidden rounded-xl bg-gradient-to-br from-secondary-500/20 to-purple-500/20 relative">
                          <img
                            src={devo.image}
                            alt={devo.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = 'https://placehold.co/200/transparent/581c87?font=roboto&text=No+Image';
                            }}
                          />
                        </div>
                        <p className="text-sm font-semibold text-center text-white group-hover:text-glow-purple transition-all">
                          {devo.name}
                        </p>
                        <p className="text-xs text-gray-400 text-center mt-1">{devo.level}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
    </>
  );
}
