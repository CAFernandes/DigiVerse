import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface CompactFilterProps {
  label: string;
  icon?: string;
  options: FilterOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

export function CompactFilter({ label, icon, options, selectedValue, onSelect }: CompactFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

  const selectedOption = options.find(opt => opt.value === selectedValue);
  const hasSelection = !!selectedValue;

  // Calcula a posição do dropdown quando ele é aberto
  useEffect(() => {
    if (isExpanded && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX,
        width: rect.width
      });
    }
  }, [isExpanded]);

  const dropdownContent = isExpanded && (
    <>
      <div className="fixed inset-0 z-[9998]" onClick={() => setIsExpanded(false)} />
      <div
        className="fixed z-[9999] glass-dropdown rounded-xl overflow-hidden min-w-[180px] max-h-[300px] overflow-y-auto animate-fade-in shadow-neon-purple"
        style={{
          top: `${dropdownPosition.top}px`,
          left: `${dropdownPosition.left}px`,
          minWidth: `${dropdownPosition.width}px`
        }}
      >
        {/* Clear/All Option */}
        <button
          onClick={() => {
            onSelect('');
            setIsExpanded(false);
          }}
          className={`w-full px-3 py-2 text-left text-sm transition-colors ${
            !selectedValue
              ? 'bg-primary-500/20 text-primary-400 font-semibold'
              : 'text-gray-300 hover:bg-white/10'
          }`}
        >
          <div className="flex items-center justify-between">
            <span>Todos</span>
            {!selectedValue && (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </div>
        </button>

        <div className="h-px bg-white/10 my-1" />

        {/* Options */}
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => {
              onSelect(option.value);
              setIsExpanded(false);
            }}
            className={`w-full px-3 py-2 text-left text-sm transition-colors ${
              selectedValue === option.value
                ? 'bg-primary-500/20 text-primary-400 font-semibold'
                : 'text-gray-300 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center justify-between">
              <span>{option.label}</span>
              <div className="flex items-center gap-2">
                {option.count !== undefined && (
                  <span className="text-xs text-gray-500">({option.count})</span>
                )}
                {selectedValue === option.value && (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </>
  );

  return (
    <div className="dropdown-container">
      <button
        ref={buttonRef}
        onClick={() => setIsExpanded(!isExpanded)}
        className={`glass-card px-3 py-2 rounded-xl flex items-center gap-2 transition-all duration-300 hover:bg-white/10 ${
          hasSelection ? 'ring-2 ring-primary-500/50 bg-primary-500/10' : ''
        }`}
      >
        {icon && <span className="text-lg">{icon}</span>}
        <span className="text-sm font-medium text-gray-300">
          {hasSelection ? selectedOption?.label : label}
        </span>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Render dropdown via Portal */}
      {dropdownContent && createPortal(dropdownContent, document.body)}
    </div>
  );
}

interface CompactFiltersBarProps {
  levelOptions: FilterOption[];
  typeOptions: FilterOption[];
  attributeOptions: FilterOption[];
  sortOptions: { value: string; label: string }[];
  selectedLevel: string;
  selectedType: string;
  selectedAttribute: string;
  sortBy: string;
  onLevelChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onAttributeChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onClearAll: () => void;
  resultCount: number;
  totalCount: number;
}

export function CompactFiltersBar({
  levelOptions,
  typeOptions,
  attributeOptions,
  sortOptions,
  selectedLevel,
  selectedType,
  selectedAttribute,
  sortBy,
  onLevelChange,
  onTypeChange,
  onAttributeChange,
  onSortChange,
  onClearAll,
  resultCount,
  totalCount
}: CompactFiltersBarProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasAnyFilter = selectedLevel || selectedType || selectedAttribute;
  const activeFiltersCount = [selectedLevel, selectedType, selectedAttribute].filter(Boolean).length;

  return (
    <div className="glass-card rounded-2xl overflow-visible" style={{ isolation: 'isolate' }}>
      {/* Collapsed Header - Always Visible */}
      <div className={`flex items-center justify-between p-3 ${isExpanded ? 'border-b border-white/10 rounded-t-2xl' : 'rounded-2xl'}`}>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 hover:text-primary-400 transition-colors"
          >
            <svg
              className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-sm font-medium text-gray-300">
              Filtros {hasAnyFilter && `(${activeFiltersCount})`}
            </span>
          </button>

          {/* Active Filters Preview (when collapsed) */}
          {!isExpanded && hasAnyFilter && (
            <div className="flex items-center gap-1">
              {selectedLevel && (
                <span className="px-2 py-1 rounded-lg bg-primary-500/20 text-primary-400 text-xs font-medium">
                  📊 {levelOptions.find(o => o.value === selectedLevel)?.label}
                </span>
              )}
              {selectedType && (
                <span className="px-2 py-1 rounded-lg bg-secondary-500/20 text-secondary-400 text-xs font-medium">
                  🎭 {typeOptions.find(o => o.value === selectedType)?.label}
                </span>
              )}
              {selectedAttribute && (
                <span className="px-2 py-1 rounded-lg bg-purple-500/20 text-purple-400 text-xs font-medium">
                  ⚡ {attributeOptions.find(o => o.value === selectedAttribute)?.label}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Results Count */}
        <p className="text-sm text-gray-400">
          {hasAnyFilter ? (
            <>
              <span className="text-primary-400 font-semibold">{resultCount}</span> de{' '}
              <span className="text-gray-300">{totalCount}</span>
            </>
          ) : (
            <>
              <span className="text-gray-300 font-semibold">{totalCount}</span> Digimons
            </>
          )}
        </p>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="p-3 space-y-3 animate-slide-down rounded-b-2xl overflow-visible">
          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-2 overflow-visible">
            <CompactFilter
              label="Nível"
              icon="📊"
              options={levelOptions}
              selectedValue={selectedLevel}
              onSelect={onLevelChange}
            />

            <CompactFilter
              label="Tipo"
              icon="🎭"
              options={typeOptions}
              selectedValue={selectedType}
              onSelect={onTypeChange}
            />

            <CompactFilter
              label="Atributo"
              icon="⚡"
              options={attributeOptions}
              selectedValue={selectedAttribute}
              onSelect={onAttributeChange}
            />

            {/* Divider */}
            <div className="h-8 w-px bg-white/10" />

            {/* Sort */}
            <CompactFilter
              label="Ordenar"
              icon="🔄"
              options={sortOptions.map(opt => ({ value: opt.value, label: opt.label }))}
              selectedValue={sortBy}
              onSelect={onSortChange}
            />

            {/* Clear All Button */}
            {hasAnyFilter && (
              <>
                <div className="h-8 w-px bg-white/10" />
                <button
                  onClick={onClearAll}
                  className="glass-card px-3 py-2 rounded-xl flex items-center gap-2 text-sm text-red-400 hover:bg-red-500/10 hover:ring-2 hover:ring-red-500/30 transition-all"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Limpar {activeFiltersCount > 1 ? `(${activeFiltersCount})` : ''}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
