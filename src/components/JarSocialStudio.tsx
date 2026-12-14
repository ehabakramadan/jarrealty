import React, { useState } from 'react';
import { Sparkles, Copy, Check, Share2, MessageCircle, Video, Linkedin, Instagram, Download, Image } from 'lucide-react';
import { CurrencyCode, JarProject, JarUnit, formatMoney } from '../data/jarProjects';

interface JarSocialStudioProps {
  project: JarProject;
  unit: JarUnit;
  currency: CurrencyCode;
}

type Channel = 'instagram' | 'whatsapp' | 'linkedin' | 'reel';
type Tone = 'luxury' | 'investment' | 'urgency';

export const JarSocialStudio: React.FC<JarSocialStudioProps> = ({ project, unit, currency }) => {
  const [channel, setChannel] = useState<Channel>('instagram');
  const [tone, setTone] = useState<Tone>('luxury');
  const [copied, setCopied] = useState(false);
  const [cardTheme, setCardTheme] = useState<'ivory' | 'obsidian' | 'copper'>('obsidian');

  const downloadSquareCardPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bg = cardTheme === 'ivory' ? '#FAF7F2' : cardTheme === 'copper' ? '#8F5B30' : '#16222E';
    const fg = cardTheme === 'ivory' ? '#1B2A38' : '#FFFFFF';
    const muted = cardTheme === 'ivory' ? '#526575' : '#CBD5E1';
    const accent = cardTheme === 'copper' ? '#FAF7F2' : '#C17D47';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1080);

    // Subtle border frame
    ctx.strokeStyle = cardTheme === 'ivory' ? '#DFD1BE' : 'rgba(193,125,71,0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 42, 996, 996);

    // Top-left Jar. REALTY
    ctx.fillStyle = fg;
    ctx.font = 'bold 58px -apple-system, sans-serif';
    ctx.fillText('Jar', 88, 138);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(190, 130, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = muted;
    ctx.font = '600 22px -apple-system, sans-serif';
    ctx.fillText('R E A L T Y', 212, 136);
    ctx.fillStyle = accent;
    ctx.font = '500 22px -apple-system, sans-serif';
    ctx.fillText('Communities, curated.', 88, 174);

    // Top-right Developer
    ctx.textAlign = 'right';
    ctx.fillStyle = fg;
    ctx.font = 'bold 28px -apple-system, sans-serif';
    ctx.fillText(project.developer.toUpperCase(), 992, 132);
    ctx.fillStyle = accent;
    ctx.font = '600 22px -apple-system, sans-serif';
    ctx.fillText(project.region.toUpperCase(), 992, 168);
    ctx.textAlign = 'left';

    // Divider
    ctx.fillStyle = accent;
    ctx.fillRect(88, 212, 904, 3);

    // Project & Unit headline
    ctx.fillStyle = fg;
    ctx.font = 'bold 64px -apple-system, sans-serif';
    ctx.fillText(project.name, 88, 340);
    ctx.fillStyle = muted;
    ctx.font = '500 30px -apple-system, sans-serif';
    ctx.fillText(`${unit.unitNo} · ${unit.unitType} · ${unit.buaSqm} m²`, 88, 398);
    ctx.fillText(`${project.location} · ${unit.view}`, 88, 444);

    // Price Highlight Box
    ctx.fillStyle = cardTheme === 'ivory' ? '#FFFFFF' : 'rgba(255,255,255,0.08)';
    ctx.fillRect(88, 515, 904, 210);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(88, 515, 904, 210);

    ctx.fillStyle = accent;
    ctx.font = 'bold 24px -apple-system, sans-serif';
    ctx.fillText('TOTAL UNIT PRICE', 128, 575);
    ctx.fillStyle = fg;
    ctx.font = 'bold 72px monospace';
    ctx.fillText(price, 128, 662);

    // Payment Plan Pill Row
    ctx.fillStyle = muted;
    ctx.font = '600 28px -apple-system, sans-serif';
    ctx.fillText(`${unit.downPaymentPct}% Down (${dp})  ·  ${unit.installmentYears} Years Installments`, 88, 795);
    ctx.fillText(`Delivery: ${unit.delivery}  ·  Status: ${unit.status}`, 88, 845);

    // Footer
    ctx.fillStyle = accent;
    ctx.fillRect(88, 920, 904, 2);
    ctx.fillStyle = muted;
    ctx.font = '600 22px -apple-system, sans-serif';
    ctx.fillText('jar-sos.web.app  ·  DM for Payment Plan & Floor Plan', 88, 972);
    ctx.textAlign = 'right';
    ctx.fillStyle = accent;
    ctx.fillText('POWERED BY SOS', 992, 972);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `Jar_Realty_${unit.unitNo}_WhatsApp_Card.png`;
    a.click();
  };

  const price = formatMoney(unit.priceEGP, currency);
  const dp = formatMoney(Math.round(unit.priceEGP * (unit.downPaymentPct / 100)), currency);

  const generateCopy = (): string => {
    if (channel === 'whatsapp') {
      return `Hello — sharing a hand-picked opportunity from *Jar. REALTY (Communities, curated.)*\n\n🏡 *${project.name}* by ${project.developer} (${project.location})\n• Unit: *${unit.unitNo}* — ${unit.unitType} (${unit.buaSqm} m² · ${unit.view})\n• Total Price: *${price}*\n• Payment Plan: *${unit.downPaymentPct}% Down (${dp})* over *${unit.installmentYears} years*\n• Delivery: ${unit.delivery}\n\nReply *PLAN* and I will send you the co-branded payment schedule & 1-page data sheet right away.`;
    }
    if (channel === 'linkedin') {
      return `${tone === 'investment' ? 'Capital Appreciation & Yield Spotlight' : 'Curated Community Spotlight'}: ${project.name} by ${project.developer}\n\nAt Jar. REALTY, we don't just list properties — we curate communities that hold long-term lifestyle and capital value.\n\nFeatured Residence (${unit.unitNo}):\n→ ${unit.unitType} · ${unit.buaSqm} m² · ${unit.view}\n→ Starting ${price} with ${unit.downPaymentPct}% down over ${unit.installmentYears} years\n→ Location: ${project.location}\n\nConnect with our advisory desk for the full co-branded dossier, master plan, and payment schedule.\n\n#JarRealty #CommunitiesCurated #${project.region.replace(/\s+/g, '')}RealEstate #${project.developer.replace(/\s+/g, '')}`;
    }
    if (channel === 'reel') {
      return `🎬 15-SECOND REEL / TIKTOK SCRIPT — ${project.name}\n\n[0:00–0:03 HOOK — Aerial shot of ${project.name}]\nVoiceover: "Stop buying square meters. Start choosing your community."\n\n[0:03–0:09 BODY — Lagoon / Park & Unit Walkthrough]\nText on screen: ${project.name} · ${project.developer}\nVoiceover: "This ${unit.buaSqm} m² ${unit.unitType} in ${project.location} starts at ${price} — with just ${unit.downPaymentPct}% down over ${unit.installmentYears} years."\n\n[0:09–0:15 CTA — Jar. REALTY End Card]\nText on screen: Jar. REALTY — Communities, curated.\nVoiceover: "DM '${unit.unitNo}' for the live payment plan."`;
    }
    return `${tone === 'urgency' ? '✨ Limited Release · ' : '✨ '}${project.name} by ${project.developer}\n\n${project.description}\n\n📍 ${project.location}\n🏡 Featured Unit ${unit.unitNo}: ${unit.unitType} (${unit.buaSqm} m² · ${unit.view})\n💎 ${price} · ${unit.downPaymentPct}% Down · ${unit.installmentYears} Years\n\nDM us "${unit.unitNo}" for the co-branded Jar. REALTY proposal & payment plan.\n\nJar. REALTY — Communities, curated.\n#JarRealty #CommunitiesCurated #EgyptRealEstate #${project.name.replace(/\s+/g, '')}`;
  };

  const output = generateCopy();

  const handleCopy = () => {
    navigator.clipboard?.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-white border border-[#E7DEC8] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C17D47]/12 border border-[#C17D47]/30 text-[#8F5B30] text-[11px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Jar. REALTY · AI Social &amp; Marketing Studio</span>
          </div>
          <h2 className="text-2xl font-bold text-[#1B2A38] mt-2">
            Campaign Copy, WhatsApp Broadcasts &amp; Reel Scripts
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Auto-populated from live inventory for <strong>{project.name}</strong> ({unit.unitNo}) — ready to copy and publish.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="px-4 py-2.5 rounded-xl bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied to Clipboard' : 'Copy Campaign Copy'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Controls */}
        <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">Channel Format</div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'instagram' as Channel, label: 'Instagram Post', icon: Instagram },
                { id: 'whatsapp' as Channel, label: 'WhatsApp VIP', icon: MessageCircle },
                { id: 'linkedin' as Channel, label: 'LinkedIn Exec', icon: Linkedin },
                { id: 'reel' as Channel, label: '15s Reel Script', icon: Video },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setChannel(c.id)}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer ${
                      channel === c.id
                        ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#C17D47]" />
                    <span>{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">Messaging Angle</div>
            <div className="flex flex-wrap gap-2">
              {(['luxury', 'investment', 'urgency'] as Tone[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTone(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize cursor-pointer border ${
                    tone === t
                      ? 'bg-[#C17D47] text-white border-[#C17D47]'
                      : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-3.5 text-xs space-y-1">
            <div className="font-bold text-[#1B2A38] flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5 text-[#C17D47]" /> Active Unit Context
            </div>
            <div className="text-slate-600">{project.name} · {unit.unitNo}</div>
            <div className="font-mono-num font-bold text-[#C17D47]">{price}</div>
          </div>
        </div>

        {/* Live Output */}
        <div className="lg:col-span-8 space-y-5">
          {/* Square 1:1 WhatsApp & Instagram Visual Unit Card */}
          <div className="rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C17D47]">
                <Image className="w-4 h-4" /> Square 1:1 Unit Card (WhatsApp &amp; Instagram)
              </div>
              <div className="flex items-center gap-1.5">
                {(['obsidian', 'ivory', 'copper'] as const).map((th) => (
                  <button
                    key={th}
                    type="button"
                    onClick={() => setCardTheme(th)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize cursor-pointer border ${
                      cardTheme === th
                        ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                    }`}
                  >
                    {th}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={downloadSquareCardPng}
                  className="px-3 py-1.5 rounded-lg bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download 1080×1080 PNG
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <div
                className={`w-full max-w-[360px] aspect-square rounded-2xl p-6 flex flex-col justify-between border shadow-md transition-colors ${
                  cardTheme === 'ivory'
                    ? 'bg-[#FAF7F2] text-[#1B2A38] border-[#DFD1BE]'
                    : cardTheme === 'copper'
                    ? 'bg-gradient-to-br from-[#9E6435] to-[#7B4B24] text-white border-[#E0A472]/40'
                    : 'bg-gradient-to-br from-[#121C27] to-[#1B2A38] text-white border-[#C17D47]/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-current/15">
                  <div>
                    <div className="inline-flex items-baseline gap-1.5 leading-none">
                      <span className="text-xl font-bold tracking-tight">
                        Jar<span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C17D47] ml-0.5" />
                      </span>
                      <span className="text-[8.5px] font-semibold tracking-[0.25em] uppercase opacity-75">REALTY</span>
                    </div>
                    <div className="text-[9.5px] opacity-80 mt-0.5">Communities, curated.</div>
                  </div>
                  <div className="text-right leading-tight">
                    <div className="text-[10.5px] font-bold uppercase tracking-wider">{project.developer}</div>
                    <div className="text-[9px] opacity-75 uppercase">{project.region}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-2xl font-bold leading-tight">{project.name}</div>
                  <div className="text-xs opacity-85">
                    {unit.unitNo} · {unit.unitType} · {unit.buaSqm} m²
                  </div>
                  <div
                    className={`rounded-xl p-3 border mt-2 ${
                      cardTheme === 'ivory'
                        ? 'bg-white border-[#E5D9C3]'
                        : 'bg-white/10 border-white/20'
                    }`}
                  >
                    <div className="text-[9.5px] font-bold uppercase tracking-widest opacity-75">Total Unit Price</div>
                    <div className="font-mono-num text-2xl font-bold mt-0.5">{price}</div>
                  </div>
                  <div className="text-[11px] opacity-85 pt-1">
                    {unit.downPaymentPct}% Down ({dp}) · {unit.installmentYears} Years · {unit.delivery}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-current/15 flex items-center justify-between text-[9.5px] opacity-80">
                  <span>jar-sos.web.app</span>
                  <span className="font-bold uppercase tracking-wider">Powered by SOS</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E7DEC8] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between border-b border-[#EFE8DA] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C17D47]">
                Generated {channel.toUpperCase()} Draft · Jar. REALTY
              </span>
              <span className="text-[11px] text-slate-500">Co-branded with {project.developer}</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm text-[#1B2A38] leading-relaxed bg-[#FAF7F2] border border-[#E7DEC8] rounded-xl p-4 flex-1">
              {output}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
