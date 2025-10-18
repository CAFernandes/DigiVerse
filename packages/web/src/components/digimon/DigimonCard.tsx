import { useState } from 'react';
import type { Digimon } from '../../types';

interface DigimonCardProps {
  digimon: Digimon;
  onClick?: () => void;
}

export function DigimonCard({ digimon, onClick }: DigimonCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div
      onClick={onClick}
      className="glass-card p-6 rounded-3xl cursor-pointer group animate-scale-in hover:shadow-neon transition-all duration-500"
    >
      {/* Image Container with Glassmorphism */}
      <div className="relative aspect-square mb-4 overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500/20 via-secondary-500/20 to-purple-500/20">
        {/* Loading State */}
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        )}

        {/* Image */}
        <img
          src={digimon.image}
          alt={digimon.name}
          className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            setImageError(true);
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/300/transparent/581c87?font=roboto&text=No+Image';
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Floating Badge */}
        <div className="absolute top-3 right-3 glass px-3 py-1 rounded-full text-xs font-semibold text-primary-300 border border-primary-500/30 backdrop-blur-xl">
          ID: {digimon.id}
        </div>
      </div>

      {/* Info Section */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-glow transition-all truncate">
          {digimon.name}
        </h3>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm px-3 py-1.5 rounded-full glass text-primary-300 border border-primary-500/30 backdrop-blur-xl font-medium">
            {digimon.level}
          </span>
          {digimon.type && (
            <span className="text-sm px-3 py-1.5 rounded-full glass text-secondary-300 border border-secondary-500/30 backdrop-blur-xl font-medium">
              {digimon.type}
            </span>
          )}
        </div>

        {digimon.attribute && (
          <div className="flex items-center text-sm text-gray-400">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {digimon.attribute}
          </div>
        )}
      </div>

      {/* Hover Effect Line */}
      <div className="mt-4 h-0.5 bg-gradient-to-r from-primary-500 via-secondary-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full"></div>
    </div>
  );
}

interface DigimonGridProps {
  digimons: Digimon[];
  onDigimonClick: (id: number) => void;
}

export function DigimonGrid({ digimons, onDigimonClick }: DigimonGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {digimons.map((digimon, index) => (
        <div
          key={digimon.id}
          style={{
            animation: `scaleIn 0.4s ease-out ${index * 0.05}s both`
          }}
        >
          <DigimonCard digimon={digimon} onClick={() => onDigimonClick(digimon.id)} />
        </div>
      ))}
    </div>
  );
}
