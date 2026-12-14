import React, { useState } from 'react';
import {
  UserPlus,
  Sparkles,
  Repeat,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import {
  CurrencyCode,
  JAR_PROJECTS,
  JarProject,
  JarUnit,
  formatMoney,
} from '../data/jarProjects';
import { openJarUnitDocument } from '../utils/jarDocuments';

interface ToolProps {
  project: JarProject;
  unit: JarUnit;
  currency: CurrencyCode;
}

/* 1. LEAD CAPTURE & AI QUALIFIER */
export const JarLeadCaptureView: React.FC<ToolProps> = ({ project, unit, currency }) => {
  const [leads, setLeads] = useState([
    { id: 'L-101', name: 'Karim El-Sayed', phone: '+20 100 412 8890', budgetEGP: 12_000_000, interest: 'Red Sea Coastal Yield', score: 94, status: 'Hot · Ready to Reserve' },
    { id: 'L-102', name: 'Nadia Mansour', phone: '+971 50 772 3411', budgetEGP: 25_000_000, interest: 'North Coast Marina', score: 88, status: 'Warm · Proposal Sent' },
  ]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [budgetEGP, setBudgetEGP] = useState(10_000_000);
  const [interest, setInterest] = useState(project.name);

  const addLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const score = budgetEGP >= unit.priceEGP ? 96 : budgetEGP >= unit.priceEGP * 0.75 ? 84 : 71;
    setLeads((prev) => [
      {
        id: `L-${103 + prev.length}`,
        name: name.trim(),
        phone: phone.trim() || '+20 100 000 0000',
        budgetEGP,
        interest,
        score,
        status: score >= 90 ? 'Hot · AI Matched' : 'Qualified · Follow-Up',
      },
      ...prev,
    ]);
    setName('');
    setPhone('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <form onSubmit={addLead} className="lg:col-span-5 rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-3.5">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
          <UserPlus className="w-3.5 h-3.5" /> Lead Capture &amp; AI Matcher
        </div>
        <h2 className="text-xl font-bold text-[#1B2A38]">Register New Client Lead</h2>
        <input
          type="text"
          required
          placeholder="Client Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs"
        />
        <input
          type="text"
          placeholder="WhatsApp / Mobile (+20 / +971)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs font-mono-num"
        />
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Target Budget (EGP)</span>
          <input
            type="number"
            step={500000}
            value={budgetEGP}
            onChange={(e) => setBudgetEGP(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs font-mono-num font-bold"
          />
        </label>
        <input
          type="text"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="w-full rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs"
        />
        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold cursor-pointer inline-flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-4 h-4" /> Capture &amp; AI-Score Lead
        </button>
      </form>

      <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-3">
        <h3 className="text-base font-bold text-[#1B2A38]">Active Qualified Pipeline ({leads.length})</h3>
        <div className="space-y-2.5">
          {leads.map((l) => (
            <div key={l.id} className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <strong className="text-sm text-[#1B2A38]">{l.name}</strong>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 text-[10px] font-mono-num font-bold">
                    AI Match {l.score}%
                  </span>
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {l.phone} · {l.interest} · Budget: <strong className="font-mono-num">{formatMoney(l.budgetEGP, currency)}</strong>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  openJarUnitDocument({
                    project,
                    unit,
                    currency,
                    docType: 'Unit Proposal & Offer',
                    clientName: l.name,
                  })
                }
                className="px-3 py-1.5 rounded-lg bg-[#1B2A38] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#E0A472]" /> Send Proposal
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* 2. RESALE HUB */
export const JarResaleHubView: React.FC<{ currency: CurrencyCode }> = ({ currency }) => {
  const resales = [
    { unitNo: 'VR-A112 (Resale)', project: JAR_PROJECTS[0], bldg: 'Court A · Alexandra', type: '1-BR Lagoon View', bua: 86, askingEGP: 6_850_000, paidEGP: 3_900_000, belowMarketPct: 8, delivery: 'Ready / Immediate' },
    { unitNo: 'MR-B304 (Resale)', project: JAR_PROJECTS[1], bldg: 'Marina Residence', type: '2-BR Chalet', bua: 132, askingEGP: 22_900_000, paidEGP: 15_500_000, belowMarketPct: 7, delivery: 'Delivered' },
    { unitNo: 'OW-C209 (Resale)', project: JAR_PROJECTS[2], bldg: 'Hillside Phase 1', type: '3-BR Corner Apt', bua: 168, askingEGP: 11_400_000, paidEGP: 6_200_000, belowMarketPct: 11, delivery: 'Q4 2026' },
  ];

  return (
    <div className="rounded-2xl bg-white border border-[#E7DEC8] p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
            <Repeat className="w-3.5 h-3.5" /> Jar. REALTY Secondary Market Desk
          </div>
          <h2 className="text-2xl font-bold text-[#1B2A38] mt-1">Curated Resale Hub (Below Developer Price)</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {resales.map((r) => (
          <div key={r.unitNo} className="rounded-2xl bg-[#FAF7F2] border border-[#E7DEC8] p-4 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#C17D47]">{r.project.developer}</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 text-[10px] font-bold">
                  -{r.belowMarketPct}% vs Primary
                </span>
              </div>
              <div className="text-base font-bold text-[#1B2A38] mt-1">{r.project.name}</div>
              <div className="text-xs text-slate-600">{r.unitNo} · {r.type} · {r.bua} m²</div>
              <div className="mt-3 pt-2.5 border-t border-[#E7DEC8] space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Asking</span>
                  <strong className="font-mono-num text-[#1B2A38]">{formatMoney(r.askingEGP, currency)}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Owner Paid / Over</span>
                  <strong className="font-mono-num text-[#C17D47]">{formatMoney(r.paidEGP, currency)}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Handover</span>
                  <strong className="text-[#1B2A38]">{r.delivery}</strong>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                openJarUnitDocument({
                  project: r.project,
                  unit: {
                    ...r.project.units[0],
                    unitNo: r.unitNo,
                    building: r.bldg,
                    unitType: r.type,
                    buaSqm: r.bua,
                    priceEGP: r.askingEGP,
                    delivery: r.delivery,
                  },
                  currency,
                  docType: 'Unit Proposal & Offer',
                })
              }
              className="w-full py-2 rounded-xl bg-[#1B2A38] text-white text-xs font-bold cursor-pointer"
            >
              Generate Resale Dossier
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 3. ROI & RENTAL YIELD CALCULATOR */
export const JarRoiView: React.FC<ToolProps> = ({ project, unit, currency }) => {
  const [nightlyEGP, setNightlyEGP] = useState(Math.round(unit.priceEGP * 0.00075));
  const [occupancyPct, setOccupancyPct] = useState(65);
  const [appreciationPct, setAppreciationPct] = useState(14);

  const annualGrossEGP = Math.round(nightlyEGP * 365 * (occupancyPct / 100));
  const annualNetEGP = Math.round(annualGrossEGP * 0.8);
  const netYieldPct = (annualNetEGP / Math.max(1, unit.priceEGP)) * 100;
  const value5YrEGP = Math.round(unit.priceEGP * Math.pow(1 + appreciationPct / 100, 5));
  const total5YrReturnEGP = value5YrEGP - unit.priceEGP + annualNetEGP * 5;

  return (
    <div className="rounded-2xl bg-white border border-[#E7DEC8] p-6 space-y-5">
      <div>
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
          <TrendingUp className="w-3.5 h-3.5" /> Investment Advisory · {project.name}
        </div>
        <h2 className="text-2xl font-bold text-[#1B2A38] mt-1">
          ROI, Rental Yield &amp; 5-Year Capital Appreciation ({unit.unitNo})
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 space-y-4">
          <label className="block">
            <div className="flex justify-between text-xs font-bold text-slate-600">
              <span>Avg. Nightly Rental Rate</span>
              <span className="font-mono-num text-[#C17D47]">{formatMoney(nightlyEGP, currency)}/night</span>
            </div>
            <input type="range" min={2000} max={25000} step={500} value={nightlyEGP} onChange={(e) => setNightlyEGP(Number(e.target.value))} className="mt-2 w-full accent-[#C17D47]" />
          </label>
          <label className="block">
            <div className="flex justify-between text-xs font-bold text-slate-600">
              <span>Annual Occupancy Rate</span>
              <span className="font-mono-num text-[#1B2A38]">{occupancyPct}%</span>
            </div>
            <input type="range" min={30} max={90} step={5} value={occupancyPct} onChange={(e) => setOccupancyPct(Number(e.target.value))} className="mt-2 w-full accent-[#C17D47]" />
          </label>
          <label className="block">
            <div className="flex justify-between text-xs font-bold text-slate-600">
              <span>Annual Capital Appreciation</span>
              <span className="font-mono-num text-[#1B2A38]">{appreciationPct}% / yr</span>
            </div>
            <input type="range" min={5} max={25} step={1} value={appreciationPct} onChange={(e) => setAppreciationPct(Number(e.target.value))} className="mt-2 w-full accent-[#C17D47]" />
          </label>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Net Rental Yield</div>
            <div className="font-mono-num text-2xl font-bold text-[#0E7C66] mt-1">{netYieldPct.toFixed(1)}%</div>
            <div className="text-[11px] text-slate-500 mt-0.5">After 20% ops/mgmt</div>
          </div>
          <div className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Net Annual Income</div>
            <div className="font-mono-num text-xl font-bold text-[#1B2A38] mt-1">{formatMoney(annualNetEGP, currency)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Est. cash flow / yr</div>
          </div>
          <div className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Projected 5-Yr Value</div>
            <div className="font-mono-num text-xl font-bold text-[#C17D47] mt-1">{formatMoney(value5YrEGP, currency)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Compounded {appreciationPct}%/yr</div>
          </div>
          <div className="rounded-xl bg-[#1B2A38] text-white p-4">
            <div className="text-[10px] uppercase tracking-wider text-[#E0A472] font-bold">Total 5-Yr Net Gain</div>
            <div className="font-mono-num text-xl font-bold mt-1">{formatMoney(total5YrReturnEGP, currency)}</div>
            <div className="text-[11px] text-slate-300 mt-0.5">Rent + Appreciation</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 4. MARKET BENCHMARK COMPARATOR */
export const JarBenchmarkView: React.FC<{ currency: CurrencyCode }> = ({ currency }) => {
  return (
    <div className="rounded-2xl bg-white border border-[#E7DEC8] p-6 space-y-4">
      <div>
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
          <BarChart3 className="w-3.5 h-3.5" /> Cross-Developer Intelligence
        </div>
        <h2 className="text-2xl font-bold text-[#1B2A38] mt-1">Market Benchmark Across Curated Communities</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E7DEC8] text-[10px] uppercase tracking-wider text-slate-500">
              <th className="py-2.5 px-3">Community</th>
              <th className="py-2.5 px-3">Developer</th>
              <th className="py-2.5 px-3">Region</th>
              <th className="py-2.5 px-3">Avg. Price / m²</th>
              <th className="py-2.5 px-3">Payment Terms</th>
              <th className="py-2.5 px-3">Positioning</th>
            </tr>
          </thead>
          <tbody>
            {JAR_PROJECTS.map((p) => {
              const avgSqmEGP = Math.round(
                p.units.reduce((acc, u) => acc + u.priceEGP / Math.max(1, u.buaSqm), 0) / p.units.length
              );
              return (
                <tr key={p.id} className="border-b border-[#F2ECE0]">
                  <td className="py-3 px-3 font-bold text-[#1B2A38]">{p.name}</td>
                  <td className="py-3 px-3 text-slate-600">{p.developer}</td>
                  <td className="py-3 px-3">{p.region}</td>
                  <td className="py-3 px-3 font-mono-num font-bold text-[#C17D47]">
                    {formatMoney(avgSqmEGP, currency)}/m²
                  </td>
                  <td className="py-3 px-3 font-mono-num">
                    {p.units[0].downPaymentPct}% Down · {p.units[0].installmentYears} Yrs
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified Partner
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
