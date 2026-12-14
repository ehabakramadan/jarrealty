import React, { useEffect, useState } from 'react';
import {
  ZoomIn,
  X,
  Printer,
  Users,
  Plus,
  Search,
  FileText,
  Calculator,
  FileSpreadsheet,
} from 'lucide-react';
import { CurrencyCode, JAR_PROJECTS, JarProject, JarUnit, formatMoney } from '../data/jarProjects';
import {
  VERANDA_FLOORPLANS,
  VERANDA_FULL_SPECS,
  VERANDA_GALLERY,
  VERANDA_LOCATION_KEY,
  VERANDA_MASTERPLANS,
  VERANDA_UNITPLANS,
} from '../data/verandaShowcaseData';
import { openJarSpecsSheet, openJarUnitDocument } from '../utils/jarDocuments';

/* VISUAL SHOWCASE (MASTER PLANS / FLOOR PLANS / UNIT PLANS / GALLERY / SPECS) */
export const JarVisualShowcase: React.FC<{
  mode: 'masterplan' | 'floorplans' | 'unitplans' | 'gallery' | 'specs';
  project: JarProject;
  currency: CurrencyCode;
}> = ({ mode, project, currency }) => {
  const isVeranda = project.id === 'veranda-sahl-hasheesh';
  const [activeMp, setActiveMp] = useState(VERANDA_MASTERPLANS[0].id);
  const [modelFilter, setModelFilter] = useState<'ALL' | 'Alexandra' | 'Isabella' | 'Daniela'>('ALL');
  const [galleryCat, setGalleryCat] = useState<string>('ALL');
  const [specTab, setSpecTab] = useState<'apartments' | 'villas'>('apartments');
  const [zoom, setZoom] = useState<{ title: string; src: string } | null>(null);

  const mp = VERANDA_MASTERPLANS.find((m) => m.id === activeMp) || VERANDA_MASTERPLANS[0];
  const filteredFloors =
    modelFilter === 'ALL'
      ? VERANDA_FLOORPLANS
      : VERANDA_FLOORPLANS.filter((f) => f.model === modelFilter);
  const filteredUnits =
    modelFilter === 'ALL'
      ? VERANDA_UNITPLANS
      : VERANDA_UNITPLANS.filter((u) => u.model === modelFilter);
  const filteredGallery =
    galleryCat === 'ALL'
      ? VERANDA_GALLERY
      : VERANDA_GALLERY.filter((g) => g.category === galleryCat);

  return (
    <div className="space-y-5">
      {/* Lightbox Modal */}
      {zoom && (
        <div
          onClick={() => setZoom(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full rounded-2xl overflow-hidden bg-[#121C27] border border-[#C17D47]/40 shadow-2xl"
          >
            <div className="px-4 py-3 flex items-center justify-between border-b border-white/10 text-white">
              <span className="text-sm font-bold">{zoom.title}</span>
              <button
                type="button"
                onClick={() => setZoom(null)}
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

      {/* MASTER PLANS */}
      {mode === 'masterplan' && (
        <div className="rounded-2xl bg-white border border-[#E7DEC8] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
                {project.developer} · {project.name}
              </div>
              <h2 className="text-2xl font-bold text-[#1B2A38] mt-0.5">Master Plans &amp; Enclave Locator</h2>
            </div>
            {isVeranda && (
              <div className="flex flex-wrap gap-1.5">
                {VERANDA_MASTERPLANS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMp(m.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                      activeMp === m.id
                        ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {isVeranda ? (
            <>
              <div className="rounded-2xl overflow-hidden border border-[#E7DEC8] bg-[#FAF7F2] relative group">
                <img
                  src={mp.src}
                  alt={mp.label}
                  onClick={() => setZoom({ title: mp.label, src: mp.src })}
                  className="w-full max-h-[540px] object-contain bg-white cursor-zoom-in"
                />
                <button
                  type="button"
                  onClick={() => setZoom({ title: mp.label, src: mp.src })}
                  className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-[#1B2A38]/90 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-[#E0A472]" /> Full-Screen Zoom
                </button>
              </div>
              <div className="text-xs text-slate-600">{mp.subtitle}</div>
              <div className="pt-2 border-t border-[#EFE8DA]">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#C17D47] mb-2">
                  Official 29-Point Resort Location Key
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 text-[11px]">
                  {VERANDA_LOCATION_KEY.map((k) => (
                    <div key={k} className="px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E7DEC8] font-medium text-[#1B2A38]">
                      {k}
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.masterPlanNotes.map((note, idx) => (
                <div key={idx} className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4 text-sm text-[#1B2A38]">
                  <div className="text-xs font-mono-num font-bold text-[#C17D47] mb-1">0{idx + 1}</div>
                  {note}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* FLOOR & ROOF PLANS */}
      {mode === 'floorplans' && (
        <div className="rounded-2xl bg-white border border-[#E7DEC8] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
                {project.developer} · {project.name}
              </div>
              <h2 className="text-2xl font-bold text-[#1B2A38] mt-0.5">Floor &amp; Roof Plans</h2>
            </div>
            {isVeranda && (
              <div className="flex flex-wrap gap-1.5">
                {(['ALL', 'Alexandra', 'Isabella', 'Daniela'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setModelFilter(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                      modelFilter === m
                        ? 'bg-[#C17D47] text-white border-[#C17D47]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                    }`}
                  >
                    {m === 'ALL' ? 'All Models (12)' : m}
                  </button>
                ))}
              </div>
            )}
          </div>

          {isVeranda ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFloors.map((fp) => (
                <div key={fp.id} className="rounded-2xl bg-[#FAF7F2] border border-[#E7DEC8] overflow-hidden flex flex-col">
                  <div
                    onClick={() => setZoom({ title: fp.title, src: fp.src })}
                    className="bg-white p-2 h-52 flex items-center justify-center cursor-zoom-in"
                  >
                    <img src={fp.src} alt={fp.title} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#C17D47]">
                        {fp.model} · {fp.level}
                      </div>
                      <div className="text-xs font-bold text-[#1B2A38] mt-0.5">{fp.title}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setZoom({ title: fp.title, src: fp.src })}
                      className="p-2 rounded-lg bg-white border border-[#E7DEC8] cursor-pointer shrink-0"
                    >
                      <ZoomIn className="w-3.5 h-3.5 text-[#1B2A38]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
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
        </div>
      )}

      {/* UNIT PLANS */}
      {mode === 'unitplans' && (
        <div className="rounded-2xl bg-white border border-[#E7DEC8] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
                {project.developer} · {project.name}
              </div>
              <h2 className="text-2xl font-bold text-[#1B2A38] mt-0.5">Architectural Unit Plans</h2>
            </div>
            {isVeranda && (
              <div className="flex flex-wrap gap-1.5">
                {(['ALL', 'Alexandra', 'Isabella', 'Daniela'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setModelFilter(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                      modelFilter === m
                        ? 'bg-[#C17D47] text-white border-[#C17D47]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                    }`}
                  >
                    {m === 'ALL' ? 'All Plates (12)' : m}
                  </button>
                ))}
              </div>
            )}
          </div>

          {isVeranda ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredUnits.map((u) => (
                <div key={u.id} className="rounded-2xl bg-[#FAF7F2] border border-[#E7DEC8] overflow-hidden">
                  <div
                    onClick={() => setZoom({ title: `${u.model} — ${u.badge}`, src: u.src })}
                    className="bg-white p-2 h-48 flex items-center justify-center cursor-zoom-in"
                  >
                    <img src={u.src} alt={u.badge} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="p-3 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-bold uppercase text-[#C17D47]">{u.model}</div>
                      <div className="text-xs font-bold text-[#1B2A38]">{u.badge}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setZoom({ title: `${u.model} — ${u.badge}`, src: u.src })}
                      className="p-1.5 rounded-lg bg-white border border-[#E7DEC8] cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5 text-[#1B2A38]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.floorPlanTypes.map((fp) => (
                <div key={fp.title} className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4 space-y-1.5">
                  <div className="font-bold text-[#1B2A38]">{fp.title}</div>
                  <div className="text-xs font-mono-num text-[#C17D47] font-bold">{fp.area}</div>
                  <div className="text-xs text-slate-600">{fp.layout}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* GALLERY */}
      {mode === 'gallery' && (
        <div className="rounded-2xl bg-white border border-[#E7DEC8] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
                {project.developer} · {project.name}
              </div>
              <h2 className="text-2xl font-bold text-[#1B2A38] mt-0.5">Resort &amp; Architecture Gallery</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['ALL', 'Aerials & Sea', 'Pools & Lagoons', 'Architecture'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setGalleryCat(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                    galleryCat === c
                      ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                      : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGallery.map((img) => (
              <div
                key={img.id}
                onClick={() => setZoom({ title: img.title, src: img.src })}
                className="group rounded-2xl overflow-hidden border border-[#E7DEC8] bg-[#FAF7F2] cursor-zoom-in"
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-[#C17D47]">{img.category}</div>
                    <div className="text-xs font-bold text-[#1B2A38]">{img.title}</div>
                  </div>
                  <ZoomIn className="w-4 h-4 text-slate-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FINISHING SPECS */}
      {mode === 'specs' && (
        <div className="rounded-2xl bg-white border border-[#E7DEC8] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
                {project.developer} · {project.name}
              </div>
              <h2 className="text-2xl font-bold text-[#1B2A38] mt-0.5">
                Official Turnkey Finishing Specifications
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {isVeranda && (
                <>
                  <button
                    type="button"
                    onClick={() => setSpecTab('apartments')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                      specTab === 'apartments'
                        ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                    }`}
                  >
                    Apartments &amp; Penthouses
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpecTab('villas')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                      specTab === 'villas'
                        ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                    }`}
                  >
                    Sophia Standalone Villas
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => openJarSpecsSheet(project, isVeranda ? specTab : 'apartments')}
                className="px-3.5 py-1.5 rounded-lg bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Print Co-Branded Specs
              </button>
            </div>
          </div>

          {isVeranda ? (
            <div className="space-y-4">
              <div className="text-sm font-bold text-[#1B2A38]">
                {VERANDA_FULL_SPECS[specTab].title}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {VERANDA_FULL_SPECS[specTab].sections.map((sec) => (
                  <div key={sec.heading} className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#C17D47]">{sec.heading}</div>
                    <ul className="list-disc pl-4 space-y-1.5 text-xs text-[#1B2A38]">
                      {sec.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : (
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
    </div>
  );
};

/* CUSTOMER CRM & OFFER MANAGEMENT */
interface CrmCustomer {
  id: string;
  name: string;
  phone: string;
  email: string;
  nationality: string;
  stage: 'New' | 'Contacted' | 'Viewing' | 'Offer Sent' | 'Reserved';
  projectId: string;
  budgetEGP: number;
  notes: string;
}

const DEFAULT_CUSTOMERS: CrmCustomer[] = [
  {
    id: 'CRM-001',
    name: 'Tarek El-Gamal',
    phone: '+20 100 542 9810',
    email: 'tarek.elgamal@cairoholdings.eg',
    nationality: 'Egyptian',
    stage: 'Offer Sent',
    projectId: 'veranda-sahl-hasheesh',
    budgetEGP: 11_500_000,
    notes: 'Interested in Alexandra 2BR Lagoon Penthouse with roof terrace.',
  },
  {
    id: 'CRM-002',
    name: 'Sarah Al-Otaibi',
    phone: '+971 50 881 2410',
    email: 'sarah.otaibi@gulfcapital.ae',
    nationality: 'UAE / GCC',
    stage: 'Viewing',
    projectId: 'veranda-sahl-hasheesh',
    budgetEGP: 15_000_000,
    notes: 'Red Sea holiday home + USD short-term rental yield.',
  },
];

export const JarCrmOffersView: React.FC<{
  project: JarProject;
  unit: JarUnit;
  currency: CurrencyCode;
}> = ({ project, unit, currency }) => {
  const [customers, setCustomers] = useState<CrmCustomer[]>(() => {
    try {
      const saved = localStorage.getItem('jar_crm_customers');
      return saved ? JSON.parse(saved) : DEFAULT_CUSTOMERS;
    } catch {
      return DEFAULT_CUSTOMERS;
    }
  });
  const [query, setQuery] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [nationality, setNationality] = useState('Egyptian');
  const [stage, setStage] = useState<CrmCustomer['stage']>('New');
  const [budgetEGP, setBudgetEGP] = useState(10_000_000);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('jar_crm_customers', JSON.stringify(customers));
    } catch {
      // ignore storage errors
    }
  }, [customers]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCustomers((prev) => [
      {
        id: `CRM-${String(prev.length + 1).padStart(3, '0')}`,
        name: name.trim(),
        phone: phone.trim() || '+20 100 000 0000',
        email: email.trim() || 'client@jarrealty.com',
        nationality,
        stage,
        projectId: project.id,
        budgetEGP,
        notes: notes.trim() || `Interested in ${project.name}`,
      },
      ...prev,
    ]);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.phone.includes(query) ||
      c.notes.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Add Customer Form */}
      <form onSubmit={handleAdd} className="lg:col-span-4 rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-3">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C17D47]">
          <Users className="w-3.5 h-3.5" /> Jar. REALTY Customer CRM
        </div>
        <h2 className="text-xl font-bold text-[#1B2A38]">Add New Customer</h2>
        <input
          type="text"
          required
          placeholder="Customer Full Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            placeholder="Mobile / WhatsApp"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs font-mono-num"
          />
          <input
            type="text"
            placeholder="Nationality"
            value={nationality}
            onChange={(e) => setNationality(e.target.value)}
            className="rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs"
          />
        </div>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs"
        />
        <div className="grid grid-cols-2 gap-2">
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value as CrmCustomer['stage'])}
            className="rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs font-bold"
          >
            <option value="New">Stage: New</option>
            <option value="Contacted">Stage: Contacted</option>
            <option value="Viewing">Stage: Viewing</option>
            <option value="Offer Sent">Stage: Offer Sent</option>
            <option value="Reserved">Stage: Reserved</option>
          </select>
          <input
            type="number"
            step={500000}
            value={budgetEGP}
            onChange={(e) => setBudgetEGP(Number(e.target.value) || 0)}
            className="rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs font-mono-num font-bold"
          />
        </div>
        <input
          type="text"
          placeholder="Unit preference / notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-xl border border-[#DFD1BE] px-3 py-2 text-xs"
        />
        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Save Customer to CRM
        </button>
      </form>

      {/* Customer Directory & 1-Click Co-Branded Offers */}
      <div className="lg:col-span-8 rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-[#1B2A38]">
            Customer Directory &amp; Co-Branded Offers ({filtered.length})
          </h3>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search customers..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-xl border border-[#DFD1BE] text-xs"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filtered.map((c) => {
            const cProj = JAR_PROJECTS.find((p) => p.id === c.projectId) || project;
            const cUnit = cProj.id === project.id ? unit : cProj.units[0];
            return (
              <div
                key={c.id}
                className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <strong className="text-sm text-[#1B2A38]">{c.name}</strong>
                    <span className="px-2 py-0.5 rounded-full bg-[#1B2A38] text-[#F5DEC9] text-[10px] font-bold">
                      {c.stage}
                    </span>
                    <span className="text-[11px] text-slate-500">{c.nationality}</span>
                  </div>
                  <div className="text-xs text-slate-600">
                    {c.phone} · {c.email} · Budget:{' '}
                    <strong className="font-mono-num text-[#C17D47]">{formatMoney(c.budgetEGP, currency)}</strong>
                  </div>
                  <div className="text-[11px] text-slate-500">{c.notes}</div>
                </div>
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      openJarUnitDocument({
                        project: cProj,
                        unit: cUnit,
                        currency,
                        docType: 'Unit Proposal & Offer',
                        clientName: c.name,
                      })
                    }
                    className="px-2.5 py-1.5 rounded-lg bg-[#1B2A38] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <FileText className="w-3 h-3 text-[#E0A472]" /> Offer
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openJarUnitDocument({
                        project: cProj,
                        unit: cUnit,
                        currency,
                        docType: 'Official Payment Plan',
                        clientName: c.name,
                      })
                    }
                    className="px-2.5 py-1.5 rounded-lg bg-[#C17D47] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Calculator className="w-3 h-3" /> Plan
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openJarUnitDocument({
                        project: cProj,
                        unit: cUnit,
                        currency,
                        docType: '1-Page Unit Data Sheet',
                        clientName: c.name,
                      })
                    }
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DFD1BE] text-[#1B2A38] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3 h-3 text-[#C17D47]" /> Sheet
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
