'use client';

import { useSearchParams } from 'next/navigation';
import type { Treatment } from '@/sanity/lib/queries';
import { AREAS, CONCERNS, TECHS } from '@/data/taxonomy';
import TreatmentCards from './TreatmentCards';

const AXES = [
  { key: 'area', label: 'Area', values: AREAS },
  { key: 'concern', label: 'Concern', values: CONCERNS },
  { key: 'tech', label: 'Technology', values: TECHS }
] as const;

export default function TreatmentsGrid({ treatments }: { treatments: Treatment[] }) {
  const searchParams = useSearchParams();

  const filters = {
    area: searchParams.get('area') || 'All',
    concern: searchParams.get('concern') || 'All',
    tech: searchParams.get('tech') || 'All'
  };

  function replaceFilters(params: URLSearchParams) {
    const query = params.toString();
    window.history.replaceState(null, '', query ? `/treatments/?${query}` : '/treatments/');
  }

  function setAxis(axis: keyof typeof filters, value: string) {
    const params = new URLSearchParams(window.location.search);
    if (value === 'All') params.delete(axis);
    else params.set(axis, value);
    replaceFilters(params);
  }

  function clearAll() {
    const params = new URLSearchParams(window.location.search);
    for (const { key } of AXES) params.delete(key);
    replaceFilters(params);
  }

  const shown = treatments.filter(treatment =>
    (filters.area === 'All' || treatment.areas.some(area => area === filters.area)) &&
    (filters.concern === 'All' || treatment.concerns.includes(filters.concern)) &&
    (filters.tech === 'All' || treatment.techs.some(tech => tech === filters.tech))
  );

  return (
    <>
      <section className="idx-filter-bar">
        <div className="idx-filter-bar__inner">
          <div className="idx-filter-row">
            {AXES.map((axis) => (
              <label className="idx-filter-select" key={axis.key}>
                <span className="idx-filter-select__label">{axis.label}</span>
                <select
                  value={filters[axis.key]}
                  onChange={(e) => setAxis(axis.key, e.target.value)}
                  aria-label={`Filter by ${axis.label}`}
                >
                  <option value="All">All</option>
                  {axis.values.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </div>
      </section>

      <section className="idx-results">
        <div className="idx-results__inner">
          <div className="idx-results__meta">
            <p className="idx-results__count">Showing <strong>{shown.length}</strong> of {treatments.length} treatments</p>
            <a href="#" className="idx-results__clear" onClick={(e) => { e.preventDefault(); clearAll(); }}>Clear filters</a>
          </div>

          {shown.length > 0 ? (
            <TreatmentCards treatments={shown} area={filters.area} tech={filters.tech} />
          ) : (
            <div className="idx-empty">
              <p>No treatment matches that combination.</p>
              <a href="#" onClick={(e) => { e.preventDefault(); clearAll(); }}>Reset filters</a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
