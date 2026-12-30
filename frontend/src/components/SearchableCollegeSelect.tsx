import React, { useState, useEffect, useRef, useMemo } from 'react';
import { College } from '../types';
import { Building, Search, Check, ChevronDown, X, Loader2, MapPin } from 'lucide-react';

interface SearchableCollegeSelectProps {
  colleges: College[];
  selectedCollegeId: string;
  onChange: (collegeId: string) => void;
  loading?: boolean;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  variant?: 'default' | 'editorial';
  loadError?: string;
  onRetry?: () => void;
}

const COMMON_ACRONYMS: Record<string, string[]> = {
  tcet: ['thakur college of engineering and technology'],
  tcsc: ['thakur college of science and commerce'],
  viva: ['viva institute of technology'],
  slrtce: ['shree l. r. tiwari college of engineering', 'tiwari'],
  spit: ['sardar patel institute of technology'],
  spce: ['sardar patel college of engineering'],
  vjti: ['veermata jijabai technological institute'],
  kjsce: ['k. j. somaiya college of engineering'],
  kjsit: ['k. j. somaiya institute of technology'],
  somaiya: ['somaiya'],
  mithibai: ['mithibai college'],
  nm: ['n. m. college'],
  iitb: ['indian institute of technology bombay'],
  iit: ['indian institute of technology bombay'],
  sfit: ['st. francis institute of technology'],
  tsec: ['thadomal shahani engineering college'],
  crce: ['fr. conceicao rodrigues college of engineering'],
  fcrit: ['fr. c. rodrigues institute of technology'],
  vesit: ["vivekanand education society's institute of technology"],
  dbit: ['don bosco institute of technology'],
  sakec: ['shah & anchor kutchhi engineering college'],
  apsit: ['a. p. shah institute of technology'],
  rait: ['ramrao adik institute of technology'],
  pce: ['pillai college of engineering'],
  ict: ['institute of chemical technology'],
  xie: ['xavier institute of engineering'],
  kes: ["kandivli education society's shroff college"],
  nmims: ['mukesh patel', 'nmims'],
};

export const SearchableCollegeSelect: React.FC<SearchableCollegeSelectProps> = ({
  colleges,
  selectedCollegeId,
  onChange,
  loading = false,
  placeholder = 'Select College / University...',
  error,
  disabled = false,
  variant = 'default',
  loadError,
  onRetry,
}) => {
  const isEditorial = variant === 'editorial';
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Find currently selected college object
  const selectedCollege = useMemo(
    () => colleges.find((c) => c.id === selectedCollegeId),
    [colleges, selectedCollegeId],
  );

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Auto focus search input when dropdown opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    } else {
      setSearchTerm('');
    }
  }, [isOpen]);

  // Filter colleges based on user query
  const filteredColleges = useMemo(() => {
    if (!searchTerm.trim()) {
      return colleges;
    }
    const clean = searchTerm.trim().toLowerCase();
    const acronymTargets = COMMON_ACRONYMS[clean] || [];

    return colleges.filter((c) => {
      const name = c.name.toLowerCase();
      const area = (c.area || '').toLowerCase();
      const city = (c.city || '').toLowerCase();

      // Direct substring match
      if (name.includes(clean) || area.includes(clean) || city.includes(clean)) {
        return true;
      }

      // Acronym alias match
      if (acronymTargets.some((target) => name.includes(target))) {
        return true;
      }

      return false;
    });
  }, [colleges, searchTerm]);

  const handleSelect = (id: string) => {
    onChange(id);
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* Trigger Button */}
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => {
          if (!disabled) {
            const nextOpen = !isOpen;
            setIsOpen(nextOpen);
            if (nextOpen && colleges.length === 0 && !loading && onRetry) {
              onRetry();
            }
          }
        }}
        onKeyDown={(e) => {
          if (!disabled && !loading && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            setIsOpen(!isOpen);
          }
        }}
        className={
          isEditorial
            ? `w-full flex items-center justify-between py-3 bg-transparent border-0 border-b text-sm sm:text-base transition cursor-pointer select-none ${
                disabled
                  ? 'opacity-60 cursor-not-allowed border-[#111110]/20'
                  : isOpen
                    ? 'border-[#111110]'
                    : error
                      ? 'border-red-600'
                      : 'border-[#111110]/30 hover:border-[#111110]/60'
              }`
            : `w-full flex items-center justify-between pl-3.5 pr-3 py-2.5 bg-[#f4f0e8] border rounded-xl text-sm transition cursor-pointer select-none ${
                disabled
                  ? 'opacity-60 cursor-not-allowed border-[#111110]/15'
                  : isOpen
                    ? 'border-[#111110] ring-2 ring-[#0f3835]/20 bg-[#fbfaf6]'
                    : error
                      ? 'border-red-400 bg-red-50/20'
                      : 'border-[#111110]/15 hover:border-[#111110]/30 hover:bg-[#fbfaf6]'
              }`
        }
      >
        <div className="flex items-center gap-2.5 overflow-hidden pr-2">
          {loading ? (
            <Loader2
              className={`w-4 h-4 animate-spin shrink-0 ${
                isEditorial ? 'text-[#111110]' : 'text-[#0f3835]'
              }`}
            />
          ) : !isEditorial ? (
            <Building
              className={`w-4 h-4 shrink-0 ${
                selectedCollege ? 'text-[#0f3835]' : 'text-[#78716c]'
              }`}
            />
          ) : null}

          {selectedCollege ? (
            <div className="truncate text-left leading-tight">
              <span
                className={`font-semibold block truncate ${
                  isEditorial ? 'text-[#111110]' : 'text-[#111110]'
                }`}
              >
                {selectedCollege.name}
              </span>
              <span
                className={`text-[11px] block truncate ${
                  isEditorial ? 'text-[#57534e]' : 'text-[#57534e]'
                }`}
              >
                {selectedCollege.area ? `${selectedCollege.area}, ` : ''}
                {selectedCollege.city || 'Mumbai'}
              </span>
            </div>
          ) : (
            <span
              className={`truncate ${
                isEditorial ? 'text-[#111110]/40' : 'text-[#57534e]'
              }`}
            >
              {loading ? 'Loading colleges directory...' : placeholder}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {selectedCollege && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className={`p-1 rounded-lg transition ${
                isEditorial
                  ? 'hover:bg-[#111110]/10 text-[#57534e] hover:text-[#111110]'
                  : 'hover:bg-[#dfd6c5] text-[#78716c] hover:text-[#111110]'
              }`}
              title="Clear selection"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isEditorial
                ? isOpen
                  ? 'rotate-180 text-[#111110]'
                  : 'text-[#57534e]'
                : isOpen
                  ? 'rotate-180 text-[#0f3835]'
                  : 'text-[#78716c]'
            }`}
          />
        </div>
      </div>

      {/* Error Message */}
      {error && <p className="text-xs text-red-500 mt-1 font-medium">{error}</p>}

      {/* Searchable Dropdown Popup */}
      {isOpen && (
        <div
          className={`absolute z-50 left-0 right-0 mt-1.5 rounded-2xl shadow-xl overflow-hidden ${
            isEditorial
              ? 'bg-[#f7f3eb] border border-[#111110]/20'
              : 'bg-[#fbfaf6] border border-[#111110]/15 animate-in fade-in zoom-in-95 duration-150'
          }`}
        >
          {/* Search Header */}
          <div
            className={`p-2.5 border-b ${
              isEditorial
                ? 'border-[#111110]/10 bg-[#f0ebe1]'
                : 'border-[#111110]/10 bg-[#f0ebe1]/80'
            }`}
          >
            <div className="relative">
              <Search
                className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
                  isEditorial ? 'text-[#57534e]' : 'text-[#78716c]'
                }`}
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search college, area, or acronym (e.g. Thakur, VJTI, SPIT)..."
                className={
                  isEditorial
                    ? 'w-full pl-9 pr-8 py-2 bg-[#f7f3eb] border border-[#111110]/20 rounded-xl text-xs sm:text-sm text-[#111110] placeholder:text-[#57534e]/70 focus:outline-none focus:border-[#111110] transition'
                    : 'w-full pl-9 pr-8 py-2 bg-[#fbfaf6] border border-[#111110]/15 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0f3835]/25 focus:border-[#111110] focus:border-[#111110] transition'
                }
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78716c] hover:text-[#111110] p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div
              className={`flex items-center justify-between px-1 pt-2 text-[11px] ${
                isEditorial ? 'text-[#57534e]' : 'text-[#57534e]'
              }`}
            >
              <span>Mumbai Metropolitan Region Colleges</span>
              <span
                className={`font-semibold ${
                  isEditorial ? 'text-[#111110]' : 'text-[#0f3835]'
                }`}
              >
                {filteredColleges.length} {filteredColleges.length === 1 ? 'result' : 'colleges'}
              </span>
            </div>
          </div>

          {/* College Options List */}
          <div
            className={`max-h-64 overflow-y-auto divide-y py-1 ${
              isEditorial ? 'divide-[#111110]/10' : 'divide-[#111110]/10'
            }`}
          >
            {filteredColleges.length > 0 ? (
              filteredColleges.map((c) => {
                const isSelected = c.id === selectedCollegeId;
                return (
                  <div
                    key={c.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelect(c.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelect(c.id);
                      }
                    }}
                    className={`px-3.5 py-2.5 flex items-start justify-between gap-3 text-left transition cursor-pointer select-none ${
                      isEditorial
                        ? isSelected
                          ? 'bg-[#111110]/10 text-[#111110] font-semibold'
                          : 'hover:bg-[#111110]/5 text-[#111110]'
                        : isSelected
                          ? 'bg-[#0f3835]/[0.08] text-[#111110] font-semibold'
                          : 'hover:bg-[#111110]/[0.04] text-[#1d1c19]'
                    }`}
                  >
                    <div className="space-y-0.5 min-w-0 flex-1">
                      <div
                        className={`text-xs sm:text-sm font-semibold leading-tight ${
                          isEditorial ? 'text-[#111110]' : 'text-[#111110]'
                        }`}
                      >
                        {c.name}
                      </div>
                      <div
                        className={`text-[11px] flex items-center gap-1 ${
                          isEditorial ? 'text-[#57534e]' : 'text-[#57534e]'
                        }`}
                      >
                        <MapPin className="w-3 h-3 shrink-0 opacity-70" />
                        <span className="truncate">
                          {c.area ? `${c.area}, ` : ''}
                          {c.city || 'Mumbai'}
                        </span>
                      </div>
                    </div>

                    {isSelected && (
                      <div
                        className={`w-5 h-5 rounded-full text-white flex items-center justify-center shrink-0 mt-0.5 ${
                          isEditorial ? 'bg-[#111110] text-[#f0ebe1]' : 'bg-[#111110]'
                        }`}
                      >
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                );
              })
            ) : loading && colleges.length === 0 ? (
              <div className="py-8 px-4 text-center space-y-2">
                <Loader2 className="w-5 h-5 animate-spin mx-auto text-[#111110]" />
                <p className="text-xs sm:text-sm font-medium text-[#3f3c37]">
                  Loading Mumbai colleges directory...
                </p>
                <p className="text-[11px] text-[#78716c]">
                  Waking up server if idle, please wait a moment.
                </p>
              </div>
            ) : loadError && colleges.length === 0 ? (
              <div className="py-7 px-4 text-center space-y-2.5">
                <p className="text-xs sm:text-sm font-medium text-[#111110]">
                  {loadError}
                </p>
                {onRetry && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRetry();
                    }}
                    className="px-4 py-1.5 rounded-full bg-[#111110] text-[#f0ebe1] text-xs font-medium hover:bg-[#0f3835] transition"
                  >
                    Retry loading colleges
                  </button>
                )}
              </div>
            ) : (
              <div className="py-8 px-4 text-center space-y-1.5">
                <p className="text-xs sm:text-sm font-medium text-[#3f3c37]">
                  No colleges found matching "{searchTerm}"
                </p>
                <p className="text-[11px] text-[#78716c]">
                  Try searching by area (e.g. Kandivali, Andheri, Borivali) or acronym.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
