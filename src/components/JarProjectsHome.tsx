import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import {
  CurrencyCode,
  JAR_PROJECTS,
  JarProject,
  JarPropertyType,
  JarUnit,
  formatMoney,
} from '../data/jarProjects';
import { openJarUnitDocument } from '../utils/jarDocuments';
import { VERANDA_FLOORPLANS, VERANDA_UNITPLANS } from '../data/verandaShowcaseData';

type UnitType = JarProject['floorPlanTypes'][number];
type PanelMode = 'floorplans' | 'unitplans';

const parseAreaSqm = (area: string): number => {
  const m = area.match(/\d+/);
  return m ? Number(m[0]) : 0;
};

/** Payment terms (down payment % and years) for a unit type: taken from the closest matching unit of the project. */
function termsForType(project: JarProject, type: UnitType): { dpPct: number; years: number } {
  const typeWords = type.title.toLowerCase();
  const match =
    project.units.find((u) => {
      const t = u.unitType.toLowerCase();
      return typeWords.includes(t) || t.includes(typeWords.split(' ')[0]);
    }) || project.units[0];
  return { dpPct: match.downPaymentPct, years: match.installmentYears };
}

/** Builds the document unit for a unit type: price, area and unit type come from the type itself. */
function unitForType(project: JarProject, type: UnitType): JarUnit {
  const typeWords = type.title.toLowerCase();
  const match =
    project.units.find((u) => {
      const t = u.unitType.toLowerCase();
      return typeWords.includes(t) || t.includes(typeWords.split(' ')[0]);
    }) || project.units[0];
  const [lo] = areaRangeOf(type.area);
  return {
    ...match,
    unitNo: `${project.id.slice(0, 3).toUpperCase()}-${type.title.replace(/[^A-Za-z0-9]/g, '').slice(0, 6).toUpperCase()}`,
    building: project.name,
    unitType: type.title,
    bedrooms: bedroomsOf(type.title),
    buaSqm: lo || match.buaSqm,
    gardenOrRoofSqm: 0,
    priceEGP: type.startingEGP,
    view: type.layout,
  };
}

/** Veranda ships real plan drawings: each unit type maps to its architectural type codes. */
const VERANDA_TYPE_CODES: Record<string, string[]> = {
  'Studio Residence': ['C', 'F1', 'F2'],
  '1-Bedroom Lagoon Suite': ['B', 'E1', 'E2'],
  '2-Bedroom Garden / Roof Villa': ['A', 'I1', 'I2'],
};

const codesIn = (text: string): string[] =>
  Array.from(text.matchAll(/Type ([A-Z]\d?)/g)).map((m) => m[1]);

function plansForType(project: JarProject, type: UnitType, mode: PanelMode) {
  if (project.id !== 'veranda-sahl-hasheesh') return [];
  const wanted = VERANDA_TYPE_CODES[type.title] || [];
  if (mode === 'floorplans') {
    return VERANDA_FLOORPLANS.filter((f) => codesIn(f.title).some((c) => wanted.includes(c))).map(
      (f) => ({ id: f.id, title: f.title, src: f.src })
    );
  }
  return VERANDA_UNITPLANS.filter((u) => codesIn(u.badge).some((c) => wanted.includes(c))).map(
    (u) => ({ id: u.id, title: `${u.model} — ${u.badge}`, src: u.src })
  );
}

interface ThemeProps {
  isDark: boolean;
  currency: CurrencyCode;
}

const TYPE_FILTERS: Array<'All' | JarPropertyType> = [
  'All',
  'Residential',
  'Commercial',
  'Administrative',
  'Retail',
];

const BEDROOM_OPTIONS = [
  ['All', 'Any bedrooms'],
  ['0', 'Studio'],
  ['1', '1 bedroom'],
  ['2', '2 bedrooms'],
  ['3', '3 bedrooms'],
  ['4', '4+ bedrooms'],
];

const toNum = (v: string): number | null => {
  const n = Number(v);
  return v.trim() !== '' && Number.isFinite(n) ? n : null;
};

export const JarProjectsGrid: React.FC<ThemeProps & { onOpen: (id: string) => void }> = ({
  isDark,
  currency,
  onOpen,
}) => {
  const [typeFilter, setTypeFilter] = useState<'All' | JarPropertyType>('All');
  const [country, setCountry] = useState('All');
  const [city, setCity] = useState('All');
  const [area, setArea] = useState('All');
  const [developerFilter, setDeveloperFilter] = useState('All');
  const [projectFilter, setProjectFilter] = useState('All');
  const [unitCategory, setUnitCategory] = useState<'All' | JarUnitCategory>('All');
  const [bedrooms, setBedrooms] = useState('All');
  const [areaMin, setAreaMin] = useState('');
  const [areaMax, setAreaMax] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');

  const unitFiltersActive =
    unitCategory !== 'All' ||
    bedrooms !== 'All' ||
    areaMin !== '' ||
    areaMax !== '' ||
    priceMin !== '' ||
    priceMax !== '';

  // A project matches the unit-level filters when at least one of its unit types satisfies all of them.
  const unitMatches = (p: JarProject): boolean =>
    p.floorPlanTypes.some((t) => {
      if (unitCategory !== 'All' && unitCategoryOf(t.title) !== unitCategory) return false;
      if (bedrooms !== 'All') {
        const b = bedroomsOf(t.title);
        if (bedrooms === '4' ? b < 4 : b !== Number(bedrooms)) return false;
      }
      const [lo, hi] = areaRangeOf(t.area);
      const aMin = toNum(areaMin);
      const aMax = toNum(areaMax);
      if (aMin !== null && hi < aMin) return false;
      if (aMax !== null && lo > aMax) return false;
      const price = t.startingEGP / 1_000_000;
      const pMin = toNum(priceMin);
      const pMax = toNum(priceMax);
      if (pMin !== null && price < pMin) return false;
      if (pMax !== null && price > pMax) return false;
      return true;
    });

  const matches = (p: JarProject, skip?: 'country' | 'city' | 'area' | 'developer' | 'project'): boolean =>
    (typeFilter === 'All' || p.propertyTypes.includes(typeFilter)) &&
    (skip === 'country' || country === 'All' || p.country === country) &&
    (skip === 'city' || city === 'All' || p.city === city) &&
    (skip === 'area' || area === 'All' || p.area === area) &&
    (skip === 'developer' || developerFilter === 'All' || p.developer === developerFilter) &&
    (skip === 'project' || projectFilter === 'All' || p.id === projectFilter) &&
    unitMatches(p);

  const uniq = (list: string[]) => Array.from(new Set(list)).sort();
  const countries = uniq(JAR_PROJECTS.filter((p) => matches(p, 'country')).map((p) => p.country));
  const cities = uniq(JAR_PROJECTS.filter((p) => matches(p, 'city')).map((p) => p.city));
  const areas = uniq(JAR_PROJECTS.filter((p) => matches(p, 'area')).map((p) => p.area));
  const developers = uniq(JAR_PROJECTS.filter((p) => matches(p, 'developer')).map((p) => p.developer));
  const projectOptions = JAR_PROJECTS.filter((p) => matches(p, 'project'));
  const visible = JAR_PROJECTS.filter((p) => matches(p));
  const filtersActive =
    typeFilter !== 'All' ||
    country !== 'All' ||
    city !== 'All' ||
    area !== 'All' ||
    developerFilter !== 'All' ||
    projectFilter !== 'All' ||
    unitFiltersActive;

  const selectCls = `px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
    isDark
      ? 'bg-[#1B2A38] border-white/20 text-slate-100'
      : 'bg-white border-[#DFD1BE] text-[#526575]'
  }`;
  const inputCls = `w-[84px] px-2.5 py-1.5 rounded-full text-xs font-semibold border ${
    isDark
      ? 'bg-[#1B2A38] border-white/20 text-slate-100 placeholder:text-slate-400'
      : 'bg-white border-[#DFD1BE] text-[#1B2A38] placeholder:text-slate-400'
  }`;
  const labelCls = `text-[11px] font-semibold uppercase tracking-widest ${
    isDark ? 'text-slate-400' : 'text-slate-500'
  }`;

  const clearAll = () => {
    setTypeFilter('All');
    setCountry('All');
    setCity('All');
    setArea('All');
    setDeveloperFilter('All');
    setProjectFilter('All');
    setUnitCategory('All');
    setBedrooms('All');
    setAreaMin('');
    setAreaMax('');
    setPriceMin('');
    setPriceMax('');
  };

  const locationSelects: Array<[string, string, string, (v: string) => void, string[][]]> = [
    ['Country', 'All countries', country, setCountry, countries.map((c) => [c, c])],
    ['City', 'All cities', city, setCity, cities.map((c) => [c, c])],
    ['Area', 'All areas', area, setArea, areas.map((c) => [c, c])],
    ['Developer', 'All developers', developerFilter, setDeveloperFilter, developers.map((d) => [d, d])],
    ['Project', 'All projects', projectFilter, setProjectFilter, projectOptions.map((p) => [p.id, p.name])],
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Property type">
          {TYPE_FILTERS.map((t) => {
            const active = typeFilter === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                aria-pressed={active}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#C17D47] border-[#C17D47] text-white'
                    : isDark
                    ? 'border-white/20 text-slate-200 hover:bg-white/10'
                    : 'border-[#DFD1BE] text-[#526575] hover:bg-[#F2EBE0]'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {locationSelects.map(([label, allLabel, value, setValue, options]) => (
            <select
              key={label}
              aria-label={label}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className={selectCls}
            >
              <option value="All">{allLabel}</option>
              {options.map(([val, text]) => (
                <option key={val} value={val}>
                  {text}
                </option>
              ))}
            </select>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Unit type"
            value={unitCategory}
            onChange={(e) => setUnitCategory(e.target.value as 'All' | JarUnitCategory)}
            className={selectCls}
          >
            <option value="All">All unit types</option>
            {JAR_UNIT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            aria-label="Bedrooms"
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
            className={selectCls}
          >
            {BEDROOM_OPTIONS.map(([val, text]) => (
              <option key={val} value={val}>
                {text}
              </option>
            ))}
          </select>
          <span className={`${labelCls} ml-1`}>Area m²</span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            aria-label="Minimum area"
            placeholder="Min"
            value={areaMin}
            onChange={(e) => setAreaMin(e.target.value)}
            className={inputCls}
          />
          <input
            type="number"
            min={0}
            inputMode="numeric"
            aria-label="Maximum area"
            placeholder="Max"
            value={areaMax}
            onChange={(e) => setAreaMax(e.target.value)}
            className={inputCls}
          />
          <span className={`${labelCls} ml-1`}>Price EGP M</span>
          <input
            type="number"
            min={0}
            step="0.5"
            inputMode="decimal"
            aria-label="Minimum price in millions"
            placeholder="Min"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            className={inputCls}
          />
          <input
            type="number"
            min={0}
            step="0.5"
            inputMode="decimal"
            aria-label="Maximum price in millions"
            placeholder="Max"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            className={inputCls}
          />
          {filtersActive && (
            <button
              type="button"
              onClick={clearAll}
              className={`px-3 py-1.5 text-xs font-semibold cursor-pointer underline-offset-2 hover:underline ${
                isDark ? 'text-[#E0A472]' : 'text-[#9E6435]'
              }`}
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {visible.length === 0 && (
        <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
          No projects match these filters.
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        {visible.map((p) => {
          const from = Math.min(...p.floorPlanTypes.map((t) => t.startingEGP));
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onOpen(p.id)}
              className="group text-left cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
                <img
                  src={p.heroImage}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pt-3.5 space-y-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3
                    className={`text-lg font-bold tracking-tight ${
                      isDark ? 'text-white' : 'text-[#1B2A38]'
                    }`}
                  >
                    {p.name}
                  </h3>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ${
                      isDark ? 'text-[#E0A472]' : 'text-[#C17D47]'
                    }`}
                  />
                </div>
                <div
                  className={`text-[11px] font-semibold uppercase tracking-widest ${
                    isDark ? 'text-[#E0A472]' : 'text-[#9E6435]'
                  }`}
                >
                  {p.developer} · {p.location}
                </div>
                <p
                  className={`text-sm leading-relaxed line-clamp-2 ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {p.description}
                </p>
                <div
                  className={`text-xs font-semibold pt-0.5 ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  From {formatMoney(from, currency)}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const JarProjectPage: React.FC<
  ThemeProps & { project: JarProject; clientName: string; onBack: () => void }
> = ({ project, isDark, currency, clientName, onBack }) => {
  const [panel, setPanel] = useState<{ index: number; mode: PanelMode } | null>(null);
  const [zoom, setZoom] = useState<{ title: string; src: string } | null>(null);

  const btn = `px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
    isDark
      ? 'border-white/20 text-slate-100 hover:bg-white/10'
      : 'border-[#DFD1BE] text-[#1B2A38] hover:bg-[#F2EBE0]'
  }`;

  const openDoc = (type: UnitType, docType: 'Unit Proposal & Offer' | 'Official Payment Plan') => {
    const { dpPct, years } = termsForType(project, type);
    openJarUnitDocument({
      project,
      unit: unitForType(project, type),
      currency,
      docType,
      clientName,
      downPaymentPct: dpPct,
      years,
    });
  };

  return (
    <div className="space-y-8">
      <button
        type="button"
        onClick={onBack}
        className={`inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
          isDark ? 'text-slate-300 hover:text-white' : 'text-slate-500 hover:text-[#1B2A38]'
        }`}
      >
        <ArrowLeft className="w-3.5 h-3.5" /> All projects
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-end">
        <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-slate-200">
          <img src={project.heroImage} alt={project.name} className="w-full h-full object-cover" />
        </div>
        <div className="space-y-2.5">
          <div
            className={`text-[11px] font-semibold uppercase tracking-widest ${
              isDark ? 'text-[#E0A472]' : 'text-[#9E6435]'
            }`}
          >
            {project.developer} · {project.location}
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-bold tracking-tight ${
              isDark ? 'text-white' : 'text-[#1B2A38]'
            }`}
          >
            {project.name}
          </h2>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {project.description}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h3
          className={`text-sm font-bold uppercase tracking-widest ${
            isDark ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          Unit types
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {project.floorPlanTypes.map((type, index) => (
            <div
              key={type.title}
              className={`rounded-2xl border p-5 flex flex-col gap-4 ${
                isDark ? 'bg-[#162230] border-white/10' : 'bg-white border-[#E7DEC8]'
              }`}
            >
              <div className="space-y-1">
                <div
                  className={`text-base font-bold ${isDark ? 'text-white' : 'text-[#1B2A38]'}`}
                >
                  {type.title}
                </div>
                <div className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                  {type.area} · {type.layout}
                </div>
                <div
                  className={`pt-1 text-lg font-bold ${
                    isDark ? 'text-[#E8B886]' : 'text-[#C17D47]'
                  }`}
                >
                  From {formatMoney(type.startingEGP, currency)}
                </div>
                <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Payment plan: {termsForType(project, type).dpPct}% down ·{' '}
                  {termsForType(project, type).years} years
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                <button
                  type="button"
                  className={btn}
                  onClick={() => setPanel({ index, mode: 'floorplans' })}
                >
                  Floor Plan
                </button>
                <button
                  type="button"
                  className={btn}
                  onClick={() => setPanel({ index, mode: 'unitplans' })}
                >
                  Unit Plan
                </button>
                <button
                  type="button"
                  className={btn}
                  onClick={() => openDoc(type, 'Official Payment Plan')}
                >
                  Payment Plan
                </button>
                <button
                  type="button"
                  className={btn}
                  onClick={() => openDoc(type, 'Unit Proposal & Offer')}
                >
                  Unit Proposal
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {panel && (() => {
        const type = project.floorPlanTypes[panel.index];
        const plans = plansForType(project, type, panel.mode);
        const label = panel.mode === 'floorplans' ? 'Floor Plan' : 'Unit Plan';
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-[#1B2A38]'}`}>
                {type.title} · {label}
              </h3>
              <button
                type="button"
                onClick={() => setPanel(null)}
                aria-label="Close"
                className={`p-1.5 rounded-lg cursor-pointer ${
                  isDark ? 'text-slate-300 hover:bg-white/10' : 'text-slate-500 hover:bg-[#F2EBE0]'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {plans.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {plans.map((pl) => (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() => setZoom(pl)}
                    className="rounded-2xl bg-white border border-[#E7DEC8] overflow-hidden text-left cursor-zoom-in"
                  >
                    <div className="h-72 p-3 flex items-center justify-center">
                      <img src={pl.src} alt={pl.title} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div className="px-3.5 py-2.5 text-xs font-semibold text-[#1B2A38] border-t border-[#EFE8DA]">
                      {pl.title}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div
                className={`rounded-2xl border p-5 text-sm space-y-1 ${
                  isDark ? 'bg-[#162230] border-white/10 text-slate-200' : 'bg-white border-[#E7DEC8] text-slate-600'
                }`}
              >
                <div className="font-semibold">{type.title}</div>
                <div>
                  {type.area} · {type.layout}
                </div>
                <div className="text-xs opacity-80">
                  The {label.toLowerCase()} drawing for this unit type has not been uploaded yet.
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {zoom && (
        <div
          onClick={() => setZoom(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full rounded-2xl overflow-hidden bg-[#121C27]"
          >
            <div className="px-4 py-3 flex items-center justify-between text-white border-b border-white/10">
              <span className="text-sm font-bold">{zoom.title}</span>
              <button
                type="button"
                onClick={() => setZoom(null)}
                aria-label="Close"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white p-2 max-h-[80vh] overflow-auto flex justify-center">
              <img src={zoom.src} alt={zoom.title} className="max-h-[75vh] w-auto object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
