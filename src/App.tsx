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
  Images,
  Users,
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
import { JarCrmOffersView, JarVisualShowcase } from './components/JarShowcaseAndCrm';

type NavId =
  | 'dashboard'
  | 'inventory'
  | 'masterplan'
  | 'floorplans'
  | 'unitplans'
  | 'gallery'
  | 'specs'
  | 'crm'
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
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'specs', label: 'Finishing Specs', icon: ShieldCheck },
  { id: 'crm', label: 'CRM & Offers', icon: Users },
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
      {/* Header: JAR REALTY Lockup + Multi-Project Switcher */}
      <header
        className={`sticky top-0 z-40 border-b shadow-xs transition-colors ${
          isDark
            ? 'bg-[#121C27]/95 backdrop-blur-md text-white border-[#C17D47]/25'
            : 'bg-white/95 backdrop-blur-md text-[#1B2A38] border-[#E7DEC8]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6">
          <div className="min-h-16 py-2 flex flex-wrap items-center justify-between gap-3">
            {/* Final Locked JAR REALTY Wordmark */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setNav('dashboard')}
                className="text-left cursor-pointer shrink-0 py-0.5"
              >
                <div className="inline-flex items-baseline gap-1.5 leading-none">
                  <span
                    className={`text-xl sm:text-[22px] font-extrabold tracking-[0.14em] ${
                      isDark ? 'text-white' : 'text-[#111C27]'
                    }`}
                  >
                    JAR
                  </span>
                  <span
                    className={`text-lg sm:text-[20px] font-extralight tracking-[0.2em] ${
                      isDark ? 'text-[#E0A472]' : 'text-[#9E6435]'
                    }`}
                  >
                    REALTY
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-6 h-[1.5px] bg-[#C17D47] inline-block" />
                  <span
                    className={`text-[9.5px] sm:text-[10px] font-semibold tracking-[0.18em] uppercase ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    Communities, curated.
                  </span>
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

            {/* Right Executive Actions: Currency + Theme Toggle only */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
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
            {/* Hero Banner with Rich Full-Color Dynamic Project Image */}
            <section className="relative rounded-3xl overflow-hidden border border-[#1B2A38]/20 bg-[#0F1B26] text-white shadow-lg">
              <img
                src={project.heroImage}
                alt={project.name}
                className="absolute inset-0 w-full h-full object-cover opacity-100 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F1B26]/82 via-[#0F1B26]/45 to-[#0F1B26]/12" />
              <div className="relative p-6 sm:p-8 min-h-[296px] sm:min-h-[320px] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F1B26]/85 backdrop-blur-sm border border-[#C17D47]/70 text-[#F5DEC9] text-[11px] font-bold uppercase tracking-widest shadow-sm">
                  <span>{project.developer} · {project.region}</span>
                </div>
                <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white drop-shadow-sm">
                  {project.name}
                  <span className="block text-lg sm:text-2xl font-sans font-semibold text-[#E8B886] mt-1.5">
                    Jar Realty Multi-Project Sales Operating System
                  </span>
                </h1>
                <p className="text-sm sm:text-[15px] font-medium leading-relaxed max-w-xl text-slate-100 drop-shadow-xs line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setNav('inventory')}
                    className="px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-colors cursor-pointer inline-flex items-center gap-1.5 shadow-sm bg-[#C17D47] hover:bg-[#a96937] text-white"
                  >
                    <span>Live Inventory</span>
                    <ArrowUpRight className="w-4 h-4" />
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
                    className="px-4 py-2.5 rounded-xl border font-semibold text-xs sm:text-sm transition-colors cursor-pointer bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white border-white/25"
                  >
                    Unit Proposal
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
                    className="px-4 py-2.5 rounded-xl border font-semibold text-xs sm:text-sm transition-colors cursor-pointer bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white border-white/25"
                  >
                    Payment Schedule
                  </button>
                </div>
              </div>

              {/* Active Featured Unit Glass Card (Unified Sobha Realty Pattern) */}
              <div
                className={`backdrop-blur-md border rounded-2xl p-4 sm:p-5 min-w-[270px] max-w-sm shrink-0 ${
                  isDark
                    ? 'bg-white/10 border-white/15 text-white'
                    : 'bg-white/90 border-[#E7DEC8] text-[#1B2A38] shadow-sm'
                }`}
              >
                <div
                  className={`flex items-center justify-between text-[11px] uppercase tracking-widest font-semibold ${
                    isDark ? 'text-[#E8B886]' : 'text-[#9E6435]'
                  }`}
                >
                  <span>Active Featured Unit</span>
                  <span
                    className={`px-2 py-0.5 rounded-full border text-[10px] ${
                      isDark
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {selectedUnit.status}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <span
                    className={`font-mono-num text-xl font-bold whitespace-nowrap ${
                      isDark ? 'text-white' : 'text-[#1B2A38]'
                    }`}
                  >
                    {selectedUnit.unitNo}
                  </span>
                  <span
                    className={`font-mono-num text-base font-bold whitespace-nowrap ${
                      isDark ? 'text-[#E8B886]' : 'text-[#C17D47]'
                    }`}
                  >
                    {formatMoney(selectedUnit.priceEGP, currency)}
                  </span>
                </div>
                <div className={`mt-1 text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {selectedUnit.building} · {selectedUnit.unitType} · {selectedUnit.buaSqm} m²
                </div>
                <div
                  className={`mt-3 pt-3 border-t flex items-center justify-between text-[11px] ${
                    isDark ? 'border-white/10 text-slate-300' : 'border-[#EAE2D3] text-slate-600'
                  }`}
                >
                  <span>
                    Plan:{' '}
                    <strong className={isDark ? 'text-white' : 'text-[#1B2A38]'}>
                      {dpPct}% DP · {years} Yrs
                    </strong>
                  </span>
                  <span>
                    Delivery:{' '}
                    <strong className={isDark ? 'text-white' : 'text-[#1B2A38]'}>
                      {selectedUnit.delivery}
                    </strong>
                  </span>
                </div>
              </div>
              </div>
            </section>

            {/* Active Developer Bio & Project Facts Strip */}
            <section
              className={`rounded-2xl border p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors ${
                isDark
                  ? 'bg-[#162230] border-[#C17D47]/30 text-slate-100'
                  : 'bg-white border-[#E7DEC8] text-[#1B2A38]'
              }`}
            >
              <div className="space-y-1.5 max-w-3xl">
                <div
                  className={`flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-widest ${
                    isDark ? 'text-[#E8B886]' : 'text-[#C17D47]'
                  }`}
                >
                  <span>About the Developer · {project.developer}</span>
                  <span className={isDark ? 'text-slate-600' : 'text-slate-300'}>•</span>
                  <span
                    className={`font-semibold normal-case tracking-normal ${
                      isDark ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {project.developerFounded}
                  </span>
                </div>
                <p
                  className={`text-sm leading-relaxed ${
                    isDark ? 'text-slate-100' : 'text-slate-700'
                  }`}
                >
                  {project.developerBio}
                </p>
              </div>
              <div
                className={`flex flex-wrap lg:flex-col items-start lg:items-end gap-1.5 shrink-0 border-t lg:border-t-0 lg:border-l pt-3 lg:pt-0 lg:pl-5 ${
                  isDark ? 'border-white/15' : 'border-[#EFE8DA]'
                }`}
              >
                <span
                  className={`text-[10px] font-bold uppercase tracking-widest ${
                    isDark ? 'text-slate-400' : 'text-slate-400'
                  }`}
                >
                  Master Plan Footprint
                </span>
                <span
                  className={`font-mono-num text-sm font-bold ${
                    isDark ? 'text-white' : 'text-[#1B2A38]'
                  }`}
                >
                  {project.landArea}
                </span>
                <span className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                  {project.location}
                </span>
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

        {(nav === 'masterplan' || nav === 'floorplans' || nav === 'unitplans' || nav === 'gallery' || nav === 'specs') && (
          <JarVisualShowcase mode={nav} project={project} currency={currency} />
        )}

        {nav === 'crm' && (
          <JarCrmOffersView project={project} unit={selectedUnit} currency={currency} />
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

      <footer className="border-t border-[#E7DEC8] bg-white/80 py-4 px-6">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-3 items-center gap-2 text-xs text-slate-500">
          <div className="text-center sm:text-left">
            <span className="font-semibold text-[#1B2A38]">Jar Realty</span> — Communities, curated.
          </div>
          <div className="text-center font-semibold tracking-wide text-[#1B2A38]">
            Powered by <span className="text-[#C17D47]">SOS AI</span>
          </div>
          <div className="text-center sm:text-right text-[11px] text-slate-400">
            Cairo · North Coast · Red Sea
          </div>
        </div>
      </footer>
    </div>
  );
}
