import React from 'react';
import './filters.css';

interface FilterOption {
  key: string;
  label: string;
}

interface FiltersProps {
  filters: Record<string, FilterOption[]>; // { holidayType: [{key: 'Beach', label: 'Beach'}], productType: [...] }
  selectedFilters: Record<string, string>; // { holidayType: 'Beach', productType: 'Cruise' }
  onChange: (filterKey: string, value: string) => void;
  clearFilters: () => void;
}

export default function Filters({
  filters,
  selectedFilters,
  onChange,
  clearFilters,
}: FiltersProps) {
  return (
    <div className="filters-container">
      <div className="select-container">
        {Object.entries(filters).map(([filterKey, options]) => (
          <select
            key={filterKey}
            value={selectedFilters[filterKey] || ""}
            onChange={e => onChange(filterKey, e.target.value)}
          >
            <option value="">All {filterKey}</option>
            {options.map(option => (
              <option key={option.key} value={option.key}>
                {option.label}
              </option>
            ))}
          </select>
        ))}
      </div>

      <div className='button-container'>
        <button type="button" onClick={() => clearFilters()}>
          Clear Filters
        </button>
      </div>
    </div>
  );
}