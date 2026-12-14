import React, { useState } from 'react';
import {
  LayoutDashboard,
  Building2,
  Map,
  Layers,
  LayoutGrid,
  ShieldCheck,
  FileText,
  Calculator,
  FileSpreadsheet,
  Sun,
  Moon,
  ArrowUpRight,
  Sparkles,
  UserPlus,
  Repeat,
  TrendingUp,
  BarChart3,
} from 'lucide-react';
import {
  CurrencyCode,
  FX_RATES,
  JAR_PROJECTS,
  JarUnit,
  formatMoney,
} from './data/jarProjects';
import { openJarUnitDocument } from './utils/jarDocuments';
import { JarSocialStudio } from './components/JarSocialStudio';
import {
  JarBenchmarkView,
  JarLeadCaptureView,
  JarResaleHubView,
  JarRoiView,
} from './components/JarBrokerageTools';

type NavId =
  | 'dashboard'
  | 'inventory'
  | 'masterplan'
  | 'floorplans'
  | 'unitplans'
  | 'specs'
  | 'leads'
  | 'studio'
  | 'resale'
  | 'roi'
  | 'benchmark';

const NAV_ITEMS: Array<{ id: NavId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'dashboard', label: 'Command', icon: LayoutDashboard },
  { id: 'inventory', label: 'Live Inventory', icon: Building2 },
  { id: 'masterplan', label: 'Master Plans', icon: Map },
  { id: 'floorplans', label: 'Floor Plans', icon: Layers },
  { id: 'unitplans', label: 'Unit Plans', icon: LayoutGrid },
  { id: 'specs', label: 'Finishing Specs', icon: ShieldCheck },
  { id: 'leads', label: 'Lead Capture & AI', icon: UserPlus },
  { id: 'studio', label: 'AI Social Studio', icon: Sparkles },
  { id: 'resale', label: 'Resale Hub', icon: Repeat },
  { id: 'roi', label: 'ROI & Yield', icon: TrendingUp },
  { id: 'benchmark', label: 'Market Benchmark', icon: BarChart3 },
];

export default function App() {
  const [projectId, setProjectId] = useState(JAR_PROJECTS[0].id);
  const [nav, setNav] = useState<NavId>('dashboard');
  const [currency, setCurrency] = useState<CurrencyCode>('EGP');
  const [isDark, setIsDark] = useState(false);
  const [clientName, setClientName] = useState('');

  const project = JAR_PROJECTS.find((p) => p.id === projectId) || JAR_PROJECTS[0];
  const [selectedUnitNo, setSelectedUnitNo] = useState(project.units[0].unitNo);
  const selectedUnit: JarUnit =
    project.units.find((u) => u.unitNo === selectedUnitNo) || project.units[0];

  const [dpPct, setDpPct] = useState(selectedUnit.downPaymentPct);
  const [years, setYears] = useState(selectedUnit.installmentYears);

  const totalUnitsAll = JAR_PROJECTS.reduce((acc, p) => acc + p.units.length, 0);

  return (
    <div
      className={`min-h-screen flex flex-col overflow-x-hidden transition-colors duration-200 ${
        isDark ? 'jar-dark bg-[#0F1822] text-slate-100' : 'bg-[#FAF7F2] text-[#1B2A38]'
      }`}
    >
      {/* Header: Jar. REALTY Lockup + Multi-Project Switcher */}
      <header
        className={`sticky top-0 z-40 border-b shadow-xs transition-colors ${
          isDark
            ? 'bg-[#121C27]/95 backdrop-blur-md text-white border-[#C17D47]/25'
            : 'bg-white/95 backdrop-blur-md text-[#1B2A38] border-[#E7DEC8]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6">
          <div className="min-h-16 py-2 flex flex-wrap items-center justify-between gap-3">
            {/* Final Locked Jar. REALTY Wordmark */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setNav('dashboard')}
                className="text-left cursor-pointer shrink-0"
              >
                <div className="inline-flex items-baseline gap-2 leading-none">
                  <span className="text-2xl sm:text-3xl font-bold tracking-[-0.035em] inline-flex items-baseline">
                    Jar
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C17D47] ml-0.5 mb-0.5" />
                  </span>
                  <span
                    className={`text-[10.5px] font-semibold tracking-[0.28em] uppercase ${
                      isDark ? 'text-slate-300' : 'text-[#526575]'
                    }`}
                  >
                    REALTY
                  </span>
                </div>
                <div
                  className={`text-[10px] font-medium tracking-wide mt-0.5 ${
                    isDark ? 'text-[#E0A472]' : 'text-[#8F5B30]'
                  }`}
                >
                  Communities, curated.
                </div>
              </button>

              {/* Multi-Project Switcher */}
              <select
                aria-label="Select Project"
                value={projectId}
                onChange={(e) => {
                  const next = JAR_PROJECTS.find((p) => p.id === e.target.value) || JAR_PROJECTS[0];
                  setProjectId(next.id);
                  setSelectedUnitNo(next.units[0].unitNo);
                  setDpPct(next.units[0].downPaymentPct);
                  setYears(next.units[0].installmentYears);
                }}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                  isDark
                    ? 'bg-[#1B2A38] border-[#C17D47]/40 text-white'
                    : 'bg-[#FAF7F2] border-[#DFD1BE] text-[#1B2A38]'
                }`}
              >
                {JAR_PROJECTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {p.developer}
                  </option>
                ))}
              </select>
            </div>

            {/* Right Executive Actions */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() =>
                  openJarUnitDocument({
                    project,
                    unit: selectedUnit,
                    currency,
                    docType: '1-Page Unit Data Sheet',
                    clientName,
                    downPaymentPct: dpPct,
                    years,
                  })
                }
                className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  isDark
                    ? 'bg-white/8 hover:bg-white/15 border-white/15 text-slate-100'
                    : 'bg-[#FAF7F2] hover:bg-[#F0E7D8] border-[#E5D9C3] text-[#1B2A38]'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#C17D47]" /> Data Sheet
              </button>
              <button
                type="button"
                onClick={() =>
                  openJarUnitDocument({
                    project,
                    unit: selectedUnit,
                    currency,
                    docType: 'Unit Proposal & Offer',
                    clientName,
                    downPaymentPct: dpPct,
                    years,
                  })
                }
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Proposal · {selectedUnit.unitNo}</span>
              </button>

              <div
                className={`inline-flex p-0.5 rounded-lg border ${
                  isDark ? 'bg-white/10 border-white/15' : 'bg-[#F2EBE0] border-[#E5D9C3]'
                }`}
              >
                {(Object.keys(FX_RATES) as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`px-2 py-1 rounded-md text-[11px] font-mono-num font-bold cursor-pointer ${
                      currency === code
                        ? 'bg-[#C17D47] text-white'
                        : isDark
                        ? 'text-slate-300'
                        : 'text-[#526575]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsDark((v) => !v)}
                title="Toggle Light / Dark Mode"
                className={`p-2 rounded-lg border cursor-pointer ${
                  isDark
                    ? 'bg-white/10 border-white/15 text-[#E0A472]'
                    : 'bg-[#FAF7F2] border-[#E5D9C3] text-[#8F5B30]'
                }`}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <nav className="flex items-center gap-1 overflow-x-auto pb-2.5 pt-1 border-t border-current/10">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = nav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNav(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    active
                      ? 'bg-[#C17D47]/15 text-[#C17D47] border border-[#C17D47]/35'
                      : isDark
                      ? 'text-slate-300 hover:bg-white/8'
                      : 'text-[#526575] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {nav === 'dashboard' && (
          <>
            {/* Hero Banner */}
            <section
              className={`rounded-3xl p-6 sm:p-9 border shadow-sm flex flex-col lg:flex-row lg:items-end justify-between gap-6 ${
                isDark
                  ? 'bg-gradient-to-br from-[#16222E] to-[#1B2A38] border-[#C17D47]/30'
                  : 'bg-gradient-to-br from-white via-[#FAF7F2] to-[#F2E8D9] border-[#E7DEC8]'
              }`}
            >
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C17D47]/12 border border-[#C17D47]/30 text-[#8F5B30] dark:text-[#E0A472] text-[11px] font-bold uppercase tracking-widest">
                  <span>{project.developer} · {project.region}</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                  {project.name}
                  <span className="block text-lg sm:text-2xl font-medium text-[#C17D47] mt-1.5">
                    Jar Realty Multi-Project Sales Operating System
                  </span>
                </h1>
                <p className="text-sm opacity-80 leading-relaxed max-w-xl">{project.description}</p>
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setNav('inventory')}
                    className="px-4 py-2.5 rounded-xl bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Browse Live Inventory</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openJarUnitDocument({
                        project,
                        unit: selectedUnit,
                        currency,
                        docType: 'Official Payment Plan',
                        clientName,
                        downPaymentPct: dpPct,
                        years,
                      })
                    }
                    className="px-4 py-2.5 rounded-xl bg-white border border-[#DFD1BE] text-[#1B2A38] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-[#C17D47]" />
                    <span>Co-Branded Payment Plan</span>
                  </button>
                </div>
              </div>

              {/* Co-Branded Quick Offer Card */}
              <div className="rounded-2xl bg-white border border-[#E7DEC8] p-5 min-w-[280px] max-w-sm space-y-3 shadow-xs">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#C17D47]">
                  <span>Active Unit · {selectedUnit.unitNo}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 text-[10px]">
                    {selectedUnit.status}
                  </span>
                </div>
                <div className="font-mono-num text-2xl font-bold text-[#1B2A38]">
                  {formatMoney(selectedUnit.priceEGP, currency)}
                </div>
                <div className="text-xs text-slate-600">
                  {selectedUnit.building} · {selectedUnit.unitType} · {selectedUnit.buaSqm} m²
                </div>
                <input
                  type="text"
                  placeholder="Client name for co-branded proposal..."
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openJarUnitDocument({
                        project,
                        unit: selectedUnit,
                        currency,
                        docType: 'Unit Proposal & Offer',
                        clientName,
                        downPaymentPct: dpPct,
                        years,
                      })
                    }
                    className="py-2 rounded-xl bg-[#1B2A38] text-white text-xs font-bold cursor-pointer"
                  >
                    Open Proposal
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openJarUnitDocument({
                        project,
                        unit: selectedUnit,
                        currency,
                        docType: '1-Page Unit Data Sheet',
                        clientName,
                        downPaymentPct: dpPct,
                        years,
                      })
                    }
                    className="py-2 rounded-xl bg-[#C17D47] text-white text-xs font-bold cursor-pointer"
                  >
                    Data Sheet
                  </button>
                </div>
              </div>
            </section>

            {/* Portfolio Overview Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {JAR_PROJECTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setProjectId(p.id);
                    setSelectedUnitNo(p.units[0].unitNo);
                  }}
                  className={`rounded-2xl bg-white border p-4 text-left cursor-pointer transition-all ${
                    p.id === project.id ? 'border-[#C17D47] ring-2 ring-[#C17D47]/20' : 'border-[#E7DEC8]'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#C17D47]">
                    {p.developer}
                  </div>
                  <div className="text-base font-bold text-[#1B2A38] mt-1">{p.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{p.location}</div>
                  <div className="text-[11px] font-mono-num font-bold text-[#1B2A38] mt-2">
                    {p.units.length} Curated Units · {p.region}
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {nav === 'inventory' && (
          <div className="rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-[#1B2A38]">
                {project.name} — Live Inventory ({project.units.length} of {totalUnitsAll} Portfolio Units)
              </h2>
              <span className="text-xs text-slate-500">Co-Branded Header: Jar. REALTY (Left) · {project.developer} (Right)</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E7DEC8] text-[10px] uppercase tracking-wider text-slate-500">
                    <th className="py-2.5 px-3">Unit</th>
                    <th className="py-2.5 px-3">Building</th>
                    <th className="py-2.5 px-3">Type</th>
                    <th className="py-2.5 px-3">BUA</th>
                    <th className="py-2.5 px-3">Price ({currency})</th>
                    <th className="py-2.5 px-3 text-right">Co-Branded Docs</th>
                  </tr>
                </thead>
                <tbody>
                  {project.units.map((u) => (
                    <tr key={u.unitNo} className="border-b border-[#F2ECE0]">
                      <td className="py-3 px-3 font-mono-num font-bold">{u.unitNo}</td>
                      <td className="py-3 px-3">{u.building}</td>
                      <td className="py-3 px-3">{u.unitType}</td>
                      <td className="py-3 px-3 font-mono-num">{u.buaSqm} m²</td>
                      <td className="py-3 px-3 font-mono-num font-bold text-[#C17D47]">
                        {formatMoney(u.priceEGP, currency)}
                      </td>
                      <td className="py-3 px-3 text-right space-x-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            openJarUnitDocument({ project, unit: u, currency, docType: 'Unit Proposal & Offer', clientName })
                          }
                          className="px-2.5 py-1 rounded-lg bg-[#1B2A38] text-white font-bold cursor-pointer"
                        >
                          Proposal
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openJarUnitDocument({ project, unit: u, currency, docType: 'Official Payment Plan', clientName })
                          }
                          className="px-2.5 py-1 rounded-lg bg-[#C17D47] text-white font-bold cursor-pointer"
                        >
                          Plan
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(nav === 'masterplan' || nav === 'floorplans' || nav === 'unitplans' || nav === 'specs') && (
          <div className="rounded-2xl bg-white border border-[#E7DEC8] p-6 space-y-5">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
                {project.developer} · {project.name}
              </div>
              <h2 className="text-2xl font-bold text-[#1B2A38] mt-1">
                {nav === 'masterplan'
                  ? 'Master Plan & Community Layout'
                  : nav === 'specs'
                  ? 'Architectural & Finishing Specifications'
                  : 'Floor Plans & Residence Layouts'}
              </h2>
            </div>

            {nav === 'masterplan' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.masterPlanNotes.map((note, idx) => (
                  <div key={idx} className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4 text-sm text-[#1B2A38]">
                    <div className="text-xs font-mono-num font-bold text-[#C17D47] mb-1">0{idx + 1}</div>
                    {note}
                  </div>
                ))}
              </div>
            )}

            {(nav === 'floorplans' || nav === 'unitplans') && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.floorPlanTypes.map((fp) => (
                  <div key={fp.title} className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4 space-y-1.5">
                    <div className="font-bold text-[#1B2A38]">{fp.title}</div>
                    <div className="text-xs font-mono-num text-[#C17D47] font-bold">{fp.area}</div>
                    <div className="text-xs text-slate-600">{fp.layout}</div>
                    <div className="text-xs font-mono-num font-bold pt-2 text-[#1B2A38]">
                      From {formatMoney(fp.startingEGP, currency)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {nav === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.finishingSpecs.map((spec) => (
                  <div key={spec.category} className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#C17D47]">{spec.category}</div>
                    <div className="text-sm text-[#1B2A38] mt-1">{spec.detail}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {nav === 'leads' && (
          <JarLeadCaptureView project={project} unit={selectedUnit} currency={currency} />
        )}
        {nav === 'studio' && (
          <JarSocialStudio project={project} unit={selectedUnit} currency={currency} />
        )}
        {nav === 'resale' && <JarResaleHubView currency={currency} />}
        {nav === 'roi' && (
          <JarRoiView project={project} unit={selectedUnit} currency={currency} />
        )}
        {nav === 'benchmark' && <JarBenchmarkView currency={currency} />}
      </main>

      <footer className="border-t border-[#E7DEC8] py-4 px-6 text-center text-xs text-slate-500">
        <strong className="text-[#1B2A38]">Jar. REALTY</strong> — Communities, curated. · Multi-Project Brokerage SOS
      </footer>
    </div>
  );
}
