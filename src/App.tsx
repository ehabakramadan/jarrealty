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
import { JarProjectPage, JarProjectsGrid } from './components/JarProjectsHome';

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
  { id: 'dashboard', label: 'Projects', icon: LayoutDashboard },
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
  const [clientName] = useState('');
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);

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
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[68px] sm:h-[76px] flex items-center justify-between gap-3">
            {/* Final Locked JAR REALTY Wordmark */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setNav('dashboard');
                  setOpenProjectId(null);
                }}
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
                  onClick={() => {
                    setNav(item.id);
                    if (item.id === 'dashboard') setOpenProjectId(null);
                  }}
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
        {nav === 'dashboard' && !openProjectId && (
          <JarProjectsGrid
            isDark={isDark}
            currency={currency}
            onOpen={(id) => {
              const next = JAR_PROJECTS.find((p) => p.id === id) || JAR_PROJECTS[0];
              setProjectId(next.id);
              setSelectedUnitNo(next.units[0].unitNo);
              setDpPct(next.units[0].downPaymentPct);
              setYears(next.units[0].installmentYears);
              setOpenProjectId(next.id);
              window.scrollTo({ top: 0 });
            }}
          />
        )}
        {nav === 'dashboard' && openProjectId && (
          <JarProjectPage
            project={project}
            isDark={isDark}
            currency={currency}
            clientName={clientName}
            onBack={() => setOpenProjectId(null)}
          />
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
