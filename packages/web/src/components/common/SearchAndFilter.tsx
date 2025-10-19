import { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  onSearch,
  placeholder = 'Buscar Digimons...',
  className = ''
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (value: string) => {
    setQuery(value);
    onSearch(value);
  };

  return (
    <div className={`relative ${className}`}>
      <div
        className={`glass-card rounded-2xl transition-all duration-300 ${
          isFocused ? 'ring-2 ring-primary-500/50 shadow-neon' : ''
        }`}
      >
        <div className="flex items-center px-4 py-3">
          <svg
            className={`w-5 h-5 mr-3 transition-colors ${
              isFocused ? 'text-primary-400' : 'text-gray-400'
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>

          <input
            type="text"
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-500"
          />

          {query && (
            <button
              onClick={() => handleChange('')}
              className="ml-2 p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Search Suggestions/Results could go here */}
    </div>
  );
}

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterBarProps {
  options: FilterOption[];
  selectedValue?: string;
  onSelect: (value: string) => void;
  label?: string;
}

export function FilterBar({ options, selectedValue, onSelect, label }: FilterBarProps) {
  return (
    <div className="space-y-3">
      {label && <label className="text-sm font-medium text-gray-400 uppercase tracking-wide">{label}</label>}

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onSelect('')}
          className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
            !selectedValue
              ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-neon'
              : 'glass text-gray-400 hover:text-white hover:bg-white/10'
          }`}
        >
          Todos
        </button>

        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
              selectedValue === option.value
                ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-neon'
                : 'glass text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {option.label}
            {option.count !== undefined && (
              <span className="ml-2 text-xs opacity-75">({option.count})</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

interface SortOption {
  value: string;
  label: string;
}

interface SortBarProps {
  options: SortOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

export function SortBar({ options, selectedValue, onSelect }: SortBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === selectedValue),
    [options, selectedValue]
  );

  // Calcula a posição do dropdown quando ele é aberto
  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 8,
        left: rect.right + window.scrollX - 200, // Alinha à direita
        width: 200
      });
    }
  }, [isOpen]);

  const dropdownContent = isOpen && (
    <>
      <div className="fixed inset-0 z-[9998]" onClick={() => setIsOpen(false)} />
      <div
        className="fixed z-[9999] glass-dropdown rounded-xl overflow-hidden animate-slide-down shadow-neon"
        style={{
          top: `${dropdownPosition.top}px`,
          left: `${dropdownPosition.left}px`,
          width: `${dropdownPosition.width}px`
        }}
      >
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => {
              onSelect(option.value);
              setIsOpen(false);
            }}
            className={`w-full px-4 py-3 text-left hover:bg-white/10 transition-colors ${
              selectedValue === option.value ? 'bg-primary-500/20 text-primary-400' : 'text-gray-300'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </>
  );

  return (
    <div className="dropdown-container">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className="glass-card px-4 py-3 rounded-xl flex items-center space-x-2 hover:bg-white/10 transition-all"
      >
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
          />
        </svg>
        <span className="text-gray-300">{selectedOption?.label || 'Ordenar'}</span>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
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
