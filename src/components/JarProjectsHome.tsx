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
import { openJarSpecsSheet, openJarUnitDocument } from '../utils/jarDocuments';
import { JarVisualShowcase } from './JarShowcaseAndCrm';

type UnitType = JarProject['floorPlanTypes'][number];
type PanelMode = 'floorplans' | 'unitplans';

const parseAreaSqm = (area: string): number => {
  const m = area.match(/\d+/);
  return m ? Number(m[0]) : 0;
};

/** Finds a real inventory unit matching the unit type, or builds a representative one from the type's starting price. */
function unitForType(project: JarProject, type: UnitType): JarUnit {
  const typeWords = type.title.toLowerCase();
  const match = project.units.find((u) => {
    const t = u.unitType.toLowerCase();
    return typeWords.includes(t) || t.includes(typeWords.split(' ')[0]);
  });
  if (match) return { ...match, priceEGP: Math.max(match.priceEGP, 0) || type.startingEGP };
  const base = project.units[0];
  return {
    ...base,
    unitNo: `${project.id.slice(0, 3).toUpperCase()}-${type.title.replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase()}`,
    unitType: type.title,
    buaSqm: parseAreaSqm(type.area) || base.buaSqm,
    priceEGP: type.startingEGP,
  };
}

interface ThemeProps {
  isDark: boolean;
  currency: CurrencyCode;
}

export const JarProjectsGrid: React.FC<ThemeProps & { onOpen: (id: string) => void }> = ({
  isDark,
  currency,
  onOpen,
}) => (
  <JarProjectsGridInner isDark={isDark} currency={currency} onOpen={onOpen} />
);

const TYPE_FILTERS: Array<'All' | JarPropertyType> = ['All', 'Residential', 'Commercial'];

const JarProjectsGridInner: React.FC<ThemeProps & { onOpen: (id: string) => void }> = ({
  isDark,
  currency,
  onOpen,
}) => {
  const [typeFilter, setTypeFilter] = useState<'All' | JarPropertyType>('All');
  const [country, setCountry] = useState('All');
  const [city, setCity] = useState('All');
  const countries = Array.from(new Set(JAR_PROJECTS.map((p) => p.country))).sort();
  const cities = Array.from(
    new Set(
      JAR_PROJECTS.filter((p) => country === 'All' || p.country === country).map((p) => p.city)
    )
  ).sort();
  const visible = JAR_PROJECTS.filter(
    (p) =>
      (typeFilter === 'All' || p.propertyTypes.includes(typeFilter)) &&
      (country === 'All' || p.country === country) &&
      (city === 'All' || p.city === city)
  );
  const filtersActive = typeFilter !== 'All' || country !== 'All' || city !== 'All';
  const selectCls = `px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
    isDark
      ? 'bg-[#1B2A38] border-white/20 text-slate-100'
      : 'bg-white border-[#DFD1BE] text-[#526575]'
  }`;
  return (
  <div className="space-y-6">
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
      <span className={`mx-1 h-5 w-px ${isDark ? 'bg-white/20' : 'bg-[#DFD1BE]'}`} aria-hidden />
      <select
        aria-label="Country"
        value={country}
        onChange={(e) => {
          setCountry(e.target.value);
          setCity('All');
        }}
        className={selectCls}
      >
        <option value="All">All countries</option>
        {countries.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        aria-label="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className={selectCls}
      >
        <option value="All">All cities</option>
        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      {filtersActive && (
        <button
          type="button"
          onClick={() => {
            setTypeFilter('All');
            setCountry('All');
            setCity('All');
          }}
          className={`px-3 py-1.5 text-xs font-semibold cursor-pointer underline-offset-2 hover:underline ${
            isDark ? 'text-[#E0A472]' : 'text-[#9E6435]'
          }`}
        >
          Clear
        </button>
      )}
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

  const btn = `px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
    isDark
      ? 'border-white/20 text-slate-100 hover:bg-white/10'
      : 'border-[#DFD1BE] text-[#1B2A38] hover:bg-[#F2EBE0]'
  }`;

  const openDoc = (type: UnitType, docType: 'Unit Proposal & Offer' | 'Official Payment Plan') =>
    openJarUnitDocument({
      project,
      unit: unitForType(project, type),
      currency,
      docType,
      clientName,
    });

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
                <button type="button" className={btn} onClick={() => openJarSpecsSheet(project)}>
                  Finishing Specs
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {panel && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3
              className={`text-sm font-bold ${isDark ? 'text-white' : 'text-[#1B2A38]'}`}
            >
              {project.floorPlanTypes[panel.index].title} ·{' '}
              {panel.mode === 'floorplans' ? 'Floor Plan' : 'Unit Plan'}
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
          <JarVisualShowcase mode={panel.mode} project={project} currency={currency} />
        </div>
      )}
    </div>
  );
};
