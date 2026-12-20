import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Search, X, Check } from "lucide-react";

interface SearchableSelectProps {
  label: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  allowCustomInput?: boolean;
  customInputOptionLabel?: string;
}

export const SearchableSelect: React.FC<SearchableSelectProps> = ({
  label,
  required = false,
  disabled = false,
  placeholder = "Select option...",
  value,
  options,
  onChange,
  allowCustomInput = false,
  customInputOptionLabel = "Other (Type custom)"
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  // Filter options based on search query
  const filteredOptions = options.filter((opt) =>
    opt.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const handleSelect = (opt: string) => {
    onChange(opt);
    setIsOpen(false);
    setSearchQuery("");
  };

  const selectedDisplayLabel = value === "OTHER" ? customInputOptionLabel : value || placeholder;

  return (
    <div className="space-y-1.5 relative" ref={containerRef}>
      <label className="block text-xs font-semibold text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {/* Main Select Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium flex items-center justify-between transition-all bg-white text-left ${
          disabled
            ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
            : isOpen
            ? "border-emerald-600 ring-2 ring-emerald-500/20 text-slate-900 shadow-sm"
            : "border-slate-200 text-slate-900 hover:border-slate-300"
        }`}
      >
        <span className={!value ? "text-slate-400 font-normal" : "font-semibold text-slate-900"}>
          {selectedDisplayLabel}
        </span>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? "transform rotate-180 text-emerald-600" : ""}`} />
      </button>

      {/* Floating Dropdown Menu */}
      {isOpen && !disabled && (
        <div className="absolute z-50 mt-1 w-full bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden text-xs animate-in fade-in-50 duration-100">
          
          {/* Search Bar at Top */}
          <div className="p-2 border-b border-slate-100 bg-slate-50 relative flex items-center">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-4 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full pl-7 pr-7 py-1.5 bg-white rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-4 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Compact Scrollable Options Area (max-h-48 ~ 192px) */}
          <div className="max-h-48 overflow-y-auto p-1 space-y-0.5 custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isSelected = value === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelect(opt)}
                    className={`w-full px-3 py-2 text-left rounded-lg transition-colors flex items-center justify-between text-xs ${
                      isSelected
                        ? "bg-emerald-50 text-emerald-900 font-bold"
                        : "text-slate-700 hover:bg-slate-100 font-medium"
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                  </button>
                );
              })
            ) : (
              <div className="p-3 text-center text-slate-400 text-[11px]">
                No matching options found
              </div>
            )}

            {/* Custom Input Option */}
            {allowCustomInput && (
              <button
                type="button"
                onClick={() => handleSelect("OTHER")}
                className={`w-full px-3 py-2 text-left rounded-lg border-t border-slate-100 transition-colors flex items-center justify-between text-xs font-semibold text-emerald-700 hover:bg-emerald-50 ${
                  value === "OTHER" ? "bg-emerald-50 font-bold" : ""
                }`}
              >
                <span>{customInputOptionLabel}</span>
                {value === "OTHER" && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            )}
          </div>

        </div>
      )}
    </div>
  );
};
