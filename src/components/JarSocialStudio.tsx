import React, { useState } from 'react';
import {
  Sparkles,
  Copy,
  Check,
  Share2,
  MessageCircle,
  Video,
  Linkedin,
  Instagram,
  Download,
  Image,
  RefreshCw,
  Facebook,
  Smartphone,
} from 'lucide-react';
import { CurrencyCode, JarProject, JarUnit, formatMoney } from '../data/jarProjects';

interface JarSocialStudioProps {
  project: JarProject;
  unit: JarUnit;
  currency: CurrencyCode;
}

type Channel = 'instagram' | 'facebook' | 'story' | 'reel' | 'whatsapp' | 'linkedin';
type TemplateKey =
  | 'lagoon_lifestyle'
  | 'investor_roi'
  | 'payment_plan'
  | 'resale_deal'
  | 'weekend_tour'
  | 'launch_teaser';

const READY_TEMPLATES: Array<{ id: TemplateKey; label: string; hook: string }> = [
  { id: 'lagoon_lifestyle', label: 'Lagoon Lifestyle', hook: 'Wake up to turquoise lagoons & private coastal calm.' },
  { id: 'investor_roi', label: 'Investor ROI Highlight', hook: 'High-yield Red Sea & coastal income backed by strong capital growth.' },
  { id: 'payment_plan', label: 'Flexible Payment Plan', hook: 'Own in Egypt’s premier gated communities with low down payment.' },
  { id: 'resale_deal', label: 'Below-Market Resale', hook: 'Exclusive secondary-market opportunity priced below developer list.' },
  { id: 'weekend_tour', label: 'Private Site Visit', hook: 'Book a curated private tour with Jar. REALTY this weekend.' },
  { id: 'launch_teaser', label: 'New Phase Release', hook: 'Priority unit allocation now open through Jar. REALTY.' },
];

export const JarSocialStudio: React.FC<JarSocialStudioProps> = ({ project, unit, currency }) => {
  const [channel, setChannel] = useState<Channel>('instagram');
  const [template, setTemplate] = useState<TemplateKey>('lagoon_lifestyle');
  const [variation, setVariation] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [cardTheme, setCardTheme] = useState<'ivory' | 'obsidian' | 'copper'>('obsidian');
  const [cardRatio, setCardRatio] = useState<'square' | 'story'>('square');

  const price = formatMoney(unit.priceEGP, currency);
  const dp = formatMoney(Math.round(unit.priceEGP * (unit.downPaymentPct / 100)), currency);
  const activeTpl = READY_TEMPLATES.find((t) => t.id === template) || READY_TEMPLATES[0];

  const downloadCardPng = () => {
    const isStory = cardRatio === 'story';
    const W = 1080;
    const H = isStory ? 1920 : 1080;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bg = cardTheme === 'ivory' ? '#FAF7F2' : cardTheme === 'copper' ? '#8F5B30' : '#16222E';
    const fg = cardTheme === 'ivory' ? '#1B2A38' : '#FFFFFF';
    const muted = cardTheme === 'ivory' ? '#526575' : '#CBD5E1';
    const accent = cardTheme === 'copper' ? '#FAF7F2' : '#C17D47';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = cardTheme === 'ivory' ? '#DFD1BE' : 'rgba(193,125,71,0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 42, W - 84, H - 84);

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
    ctx.fillText(project.developer.toUpperCase(), W - 88, 132);
    ctx.fillStyle = accent;
    ctx.font = '600 22px -apple-system, sans-serif';
    ctx.fillText(project.region.toUpperCase(), W - 88, 168);
    ctx.textAlign = 'left';

    ctx.fillStyle = accent;
    ctx.fillRect(88, 212, W - 176, 3);

    const midY = isStory ? 620 : 340;
    ctx.fillStyle = accent;
    ctx.font = 'bold 26px -apple-system, sans-serif';
    ctx.fillText(activeTpl.label.toUpperCase(), 88, midY - 64);

    ctx.fillStyle = fg;
    ctx.font = 'bold 68px -apple-system, sans-serif';
    ctx.fillText(project.name, 88, midY);
    ctx.fillStyle = muted;
    ctx.font = '500 32px -apple-system, sans-serif';
    ctx.fillText(`${unit.unitNo} · ${unit.unitType} · ${unit.buaSqm} m²`, 88, midY + 58);
    ctx.fillText(`${project.location} · ${unit.view}`, 88, midY + 106);

    const boxY = isStory ? 920 : 515;
    ctx.fillStyle = cardTheme === 'ivory' ? '#FFFFFF' : 'rgba(255,255,255,0.08)';
    ctx.fillRect(88, boxY, W - 176, 220);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(88, boxY, W - 176, 220);

    ctx.fillStyle = accent;
    ctx.font = 'bold 24px -apple-system, sans-serif';
    ctx.fillText('TOTAL UNIT PRICE', 128, boxY + 62);
    ctx.fillStyle = fg;
    ctx.font = 'bold 74px monospace';
    ctx.fillText(price, 128, boxY + 150);

    ctx.fillStyle = muted;
    ctx.font = '600 30px -apple-system, sans-serif';
    ctx.fillText(`${unit.downPaymentPct}% Down (${dp}) · ${unit.installmentYears} Yrs`, 88, boxY + 290);
    ctx.fillText(`Delivery: ${unit.delivery} · Status: ${unit.status}`, 88, boxY + 340);

    ctx.fillStyle = accent;
    ctx.fillRect(88, H - 155, W - 176, 2);
    ctx.fillStyle = muted;
    ctx.font = '600 22px -apple-system, sans-serif';
    ctx.fillText('jar-sos.web.app · DM for Payment Plan & Floor Plan', 88, H - 104);
    ctx.textAlign = 'right';
    ctx.fillStyle = accent;
    ctx.fillText('POWERED BY SOS', W - 88, H - 104);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `Jar_Realty_${unit.unitNo}_${isStory ? 'Story_9x16' : 'Square_1x1'}.png`;
    a.click();
  };

  const hooks = [
    activeTpl.hook,
    `Hand-picked by Jar. REALTY: ${project.name} by ${project.developer}.`,
    `Don't just buy square meters—step into ${project.name}'s community.`,
  ];
  const activeHook = hooks[variation % hooks.length];

  const generateCopy = (): string => {
    if (channel === 'facebook') {
      return `🏡 ${activeHook}\n\nDiscover ${project.name} by ${project.developer} in ${project.location}.\n\n✨ Featured Residence (${unit.unitNo}):\n• ${unit.unitType} · ${unit.buaSqm} m² (${unit.view})\n• Total Price: ${price}\n• Payment Plan: ${unit.downPaymentPct}% Down (${dp}) over ${unit.installmentYears} Years\n• Delivery: ${unit.delivery}\n\n💬 Comment "DETAILS" or message Jar. REALTY on WhatsApp to receive the official co-branded unit dossier, floor plan, and payment schedule.\n\nJar. REALTY — Communities, curated.\n#JarRealty #${project.name.replace(/\s+/g, '')} #${project.developer.replace(/\s+/g, '')} #EgyptRealEstate`;
    }
    if (channel === 'story') {
      return `📱 9:16 INSTAGRAM / FACEBOOK STORY SEQUENCE (${activeTpl.label})\n\n[SLIDE 1 — Aerial Photo]\nHeadline: ${project.name}\nSub: ${activeHook}\n\n[SLIDE 2 — Unit & Payment Card]\nUnit ${unit.unitNo} · ${unit.unitType} (${unit.buaSqm} m²)\n${price} · ${unit.downPaymentPct}% Down · ${unit.installmentYears} Yrs\n\n[SLIDE 3 — Interactive Poll / CTA Sticker]\nSticker: "Want the full payment plan?" [YES — DM ME]\nFooter: Jar. REALTY — Communities, curated.`;
    }
    if (channel === 'whatsapp') {
      return `Hello — sharing a curated opportunity from *Jar. REALTY (Communities, curated.)*\n\n*${activeTpl.label}: ${project.name}* by ${project.developer}\n• Unit: *${unit.unitNo}* — ${unit.unitType} (${unit.buaSqm} m² · ${unit.view})\n• Price: *${price}*\n• Terms: *${unit.downPaymentPct}% Down (${dp})* over *${unit.installmentYears} years*\n• Delivery: ${unit.delivery}\n\nReply *PLAN* for the co-branded payment schedule & floor plan.`;
    }
    if (channel === 'linkedin') {
      return `${activeTpl.label} | ${project.name} by ${project.developer}\n\n${activeHook}\n\nFeatured Residence (${unit.unitNo}):\n→ ${unit.unitType} · ${unit.buaSqm} m² · ${unit.view}\n→ ${price} · ${unit.downPaymentPct}% down over ${unit.installmentYears} years\n→ ${project.location}\n\nConnect with Jar. REALTY for the co-branded dossier, master plan, and ROI study.\n\n#JarRealty #CommunitiesCurated #RealEstateAdvisory`;
    }
    if (channel === 'reel') {
      return `🎬 15-SECOND REEL / FB REEL SCRIPT — ${project.name}\n\n[0:00–0:03 HOOK]\nVisual: Aerial drone glide over ${project.name}\nVO: "${activeHook}"\n\n[0:03–0:10 SHOWCASE]\nVisual: Poolside + ${unit.unitType} balcony panorama\nText: ${unit.unitNo} · ${unit.buaSqm} m² · ${price} (${unit.downPaymentPct}% Down)\n\n[0:10–0:15 CTA]\nEnd Card: Jar. REALTY — Communities, curated.\nVO: "DM '${unit.unitNo}' for the live co-branded payment plan."`;
    }
    return `✨ ${activeHook}\n\n📍 ${project.name} by ${project.developer} (${project.location})\n🏡 Unit ${unit.unitNo}: ${unit.unitType} · ${unit.buaSqm} m² · ${unit.view}\n💎 ${price} · ${unit.downPaymentPct}% Down · ${unit.installmentYears} Years\n\nDM "${unit.unitNo}" for the co-branded Jar. REALTY proposal & floor plan.\n\nJar. REALTY — Communities, curated.\n#JarRealty #CommunitiesCurated #${project.name.replace(/\s+/g, '')}`;
  };

  const output = generateCopy();

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-white border border-[#E7DEC8] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B2A38] text-[#F5DEC9] text-[11px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#E0A472]" />
            <span>Jar. REALTY · AI Social &amp; Campaign Studio</span>
          </div>
          <h2 className="text-2xl font-bold text-[#1B2A38] mt-2">
            Instagram, Facebook, Stories, Reels, WhatsApp &amp; LinkedIn
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Ready-made templates + 1-click regenerate + 1080×1080 &amp; 9:16 PNG visual cards for <strong>{project.name}</strong> ({unit.unitNo}).
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setVariation((v) => v + 1)}
            className="px-3.5 py-2.5 rounded-xl bg-[#1B2A38] hover:bg-[#25384a] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#E0A472]" /> Regenerate Angle
          </button>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(output);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className="px-4 py-2.5 rounded-xl bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Post'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Controls */}
        <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">Channel Format</div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'instagram' as Channel, label: 'Instagram Post', icon: Instagram },
                { id: 'facebook' as Channel, label: 'Facebook Post', icon: Facebook },
                { id: 'story' as Channel, label: 'Story (9:16)', icon: Smartphone },
                { id: 'reel' as Channel, label: 'Reel Script', icon: Video },
                { id: 'whatsapp' as Channel, label: 'WhatsApp VIP', icon: MessageCircle },
                { id: 'linkedin' as Channel, label: 'LinkedIn Exec', icon: Linkedin },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setChannel(c.id)}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer ${
                      channel === c.id
                        ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-[#C17D47] shrink-0" />
                    <span className="truncate">{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Ready-Made Campaign Templates
            </div>
            <div className="flex flex-wrap gap-1.5">
              {READY_TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTemplate(t.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer border ${
                    template === t.id
                      ? 'bg-[#C17D47] text-white border-[#C17D47]'
                      : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                  }`}
                >
                  {t.label}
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

        {/* Right Preview & Copy */}
        <div className="lg:col-span-8 space-y-5">
          <div className="rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C17D47]">
                <Image className="w-4 h-4" /> Visual Card Designer (WhatsApp / IG / FB)
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['square', 'story'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setCardRatio(r)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                      cardRatio === r
                        ? 'bg-[#C17D47] text-white border-[#C17D47]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                    }`}
                  >
                    {r === 'square' ? '1:1 Square' : '9:16 Story'}
                  </button>
                ))}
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
                  onClick={downloadCardPng}
                  className="px-3 py-1.5 rounded-lg bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download PNG
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <div
                className={`w-full ${
                  cardRatio === 'story' ? 'max-w-[270px] aspect-[9/16]' : 'max-w-[350px] aspect-square'
                } rounded-2xl p-6 flex flex-col justify-between border shadow-md transition-all ${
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
                    <div className="text-[10px] font-bold uppercase tracking-wider">{project.developer}</div>
                    <div className="text-[9px] opacity-75 uppercase">{project.region}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#E0A472]">
                    {activeTpl.label}
                  </div>
                  <div className="text-xl font-bold leading-tight">{project.name}</div>
                  <div className="text-xs opacity-85">
                    {unit.unitNo} · {unit.unitType} · {unit.buaSqm} m²
                  </div>
                  <div
                    className={`rounded-xl p-3 border mt-2 ${
                      cardTheme === 'ivory' ? 'bg-white border-[#E5D9C3]' : 'bg-white/10 border-white/20'
                    }`}
                  >
                    <div className="text-[9.5px] font-bold uppercase tracking-widest opacity-75">Total Unit Price</div>
                    <div className="font-mono-num text-xl font-bold mt-0.5">{price}</div>
                  </div>
                  <div className="text-[11px] opacity-85 pt-1">
                    {unit.downPaymentPct}% Down ({dp}) · {unit.installmentYears} Yrs · {unit.delivery}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-current/15 flex items-center justify-between text-[9.5px] opacity-80">
                  <span>jar-sos.web.app</span>
                  <span className="font-bold uppercase tracking-wider">Powered by SOS</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E7DEC8] p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between border-b border-[#EFE8DA] pb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C17D47]">
                {channel.toUpperCase()} · {activeTpl.label} (Variation #{(variation % 3) + 1})
              </span>
              <span className="text-[11px] text-slate-500">Co-branded with {project.developer}</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm text-[#1B2A38] leading-relaxed bg-[#FAF7F2] border border-[#E7DEC8] rounded-xl p-4">
              {output}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
