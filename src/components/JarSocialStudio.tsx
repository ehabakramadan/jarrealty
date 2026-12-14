import React, { useEffect, useState } from 'react';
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
  Sun,
} from 'lucide-react';
import { CurrencyCode, JarProject, JarUnit, formatMoney } from '../data/jarProjects';
import { VERANDA_GALLERY } from '../data/verandaShowcaseData';

interface JarSocialStudioProps {
  project: JarProject;
  unit: JarUnit;
  currency: CurrencyCode;
}

type StudioMode = 'projects' | 'brand' | 'playbook';
type Channel = 'instagram' | 'facebook' | 'story' | 'reel' | 'whatsapp' | 'linkedin';
type CardDesign = 'split' | 'glass' | 'gallery' | 'sunlit';
type TemplateKey =
  | 'lagoon_lifestyle'
  | 'investor_roi'
  | 'payment_plan'
  | 'resale_deal'
  | 'weekend_tour'
  | 'launch_teaser';

type BrandCampaignKey =
  | 'brand_launch'
  | 'ai_os_power'
  | 'multi_dev'
  | 'instant_dossiers'
  | 'resale_desk'
  | 'private_concierge';

const BRAND_CAMPAIGNS: Array<{
  id: BrandCampaignKey;
  label: string;
  kicker: string;
  headline: string;
  subline: string;
  bullets: string[];
  cta: string;
}> = [
  {
    id: 'brand_launch',
    label: 'Brand Launch',
    kicker: 'JAR REALTY · COMMUNITIES, CURATED.',
    headline: 'A New Standard in Curated Real Estate Advisory',
    subline: 'Hand-picked coastal & urban communities across Egypt’s most trusted Tier-1 developers.',
    bullets: [
      'Direct partnerships with Selena Development, Emaar Misr, Orascom & Ora',
      'Data-backed unit selection, floor-plan clarity & transparent pricing',
      'Powered by SOS — our proprietary AI Sales Operating System',
    ],
    cta: 'DM "JAR" or visit jarrealty.web.app for a private portfolio consultation.',
  },
  {
    id: 'ai_os_power',
    label: 'SOS AI Operating System',
    kicker: 'POWERED BY SOS · AI SALES OS',
    headline: 'Real Estate Advisory, Running on AI Speed',
    subline: 'Zero guesswork. Live inventory, multi-currency pricing & custom payment plans in real time.',
    bullets: [
      'Live EGP / USD / EUR / GBP pricing & instant installment calculators',
      '60-second co-branded proposals, unit data sheets & payment schedules',
      'Full CRM tracking, ROI yield studies & verified secondary resale desk',
    ],
    cta: 'Experience instant, transparent property advisory at jarrealty.web.app.',
  },
  {
    id: 'multi_dev',
    label: 'Multi-Developer Portfolio',
    kicker: 'ONE ADVISORY DESK · TIER-1 DEVELOPERS',
    headline: 'Red Sea, North Coast & Cairo — Curated Under One Roof',
    subline: 'Compare Veranda Sahl Hasheesh, Marassi, O West & ZED East side-by-side with objective advice.',
    bullets: [
      'Unbiased side-by-side unit, view, BUA & delivery comparisons',
      'Authorized brokerage partner with official co-branded documentation',
      'Tailored shortlists built around your budget, yield target & timeline',
    ],
    cta: 'Message us your target budget & region — receive 3 curated options today.',
  },
  {
    id: 'instant_dossiers',
    label: 'Instant Co-Branded Dossiers',
    kicker: 'INSTANT CLIENT INTELLIGENCE',
    headline: 'Every Floor Plan, Spec & Payment Schedule in 60 Seconds',
    subline: 'No more chasing brokers for outdated PDFs or missing finishing specifications.',
    bullets: [
      'Official co-branded Unit Data Sheets & Payment Schedules',
      'High-resolution 2-per-row Floor Plans & Architectural Unit Plans',
      'Complete bilingual English & Arabic Turnkey Finishing Specifications',
    ],
    cta: 'Comment "DOSSIER" to receive a live sample pack on WhatsApp.',
  },
  {
    id: 'resale_desk',
    label: 'Verified Resale Desk',
    kicker: 'SECONDARY MARKET ADVISORY',
    headline: 'Below-Market Resale Units With Verified Developer Clearance',
    subline: 'Unlock instant equity savings on ready and near-delivery residences.',
    bullets: [
      'Full cash-to-seller + assumed developer installment breakdown',
      'Original SPA verification & zero-arrears financial clearance check',
      'Guided formal assignment & NOC transfer at developer HQ',
    ],
    cta: 'DM "RESALE" for this week’s verified below-market opportunities.',
  },
  {
    id: 'private_concierge',
    label: 'Private Client Concierge',
    kicker: 'BESPOKE ACQUISITION SERVICE',
    headline: 'From First Shortlist to Keys in Hand',
    subline: 'Dedicated private tours, remote video walk-throughs & legal transfer coordination for local and international buyers.',
    bullets: [
      'Private site visits in Sahl Hasheesh, North Coast & Greater Cairo',
      'Multi-currency guidance for GCC, European & Egyptian diaspora buyers',
      'Dedicated post-sale milestone & handover support',
    ],
    cta: 'Book your private consultation via WhatsApp or jarrealty.web.app.',
  },
];

const MARKETING_24_7_PLAN = {
  audiences: [
    {
      name: 'Cairo & Alex HNWIs / End-Users',
      channels: 'Instagram, Facebook, WhatsApp',
      peakTimes: '12:30–14:30 & 20:00–23:00 EET',
      angle: 'Curated lifestyle, flexible down payments, private weekend tours & instant dossiers.',
    },
    {
      name: 'GCC & Egyptian Expats (UAE, KSA, Kuwait)',
      channels: 'Instagram Reels, LinkedIn, WhatsApp',
      peakTimes: '19:00–23:00 GST (17:00–21:00 EET)',
      angle: 'Multi-currency USD/EUR value, remote video tours, SOS AI transparency & resale equity.',
    },
    {
      name: 'European Red Sea Buyers (DE, UK, CZ, PL)',
      channels: 'Instagram, Facebook, LinkedIn',
      peakTimes: '18:00–21:30 CET',
      angle: 'Veranda Sahl Hasheesh year-round sun, turnkey finishing specs & rental yield ROI.',
    },
    {
      name: 'Investors & Family Offices',
      channels: 'LinkedIn, Direct WhatsApp Briefs',
      peakTimes: 'Tue–Thu 09:00–11:30 & Sun 19:00 EET',
      angle: 'SOS AI operating edge, below-market resale dossiers & side-by-side developer comparison.',
    },
  ],
  weeklyCadence: [
    { day: 'Sunday', slot: '13:00 & 20:30 EET', pillar: 'Brand & SOS AI Authority', format: 'LinkedIn + IG Carousel', topic: 'How JAR REALTY uses SOS AI OS to deliver live pricing & 60-second co-branded dossiers.' },
    { day: 'Monday', slot: '14:00 & 21:00 EET', pillar: 'Featured Community Spotlight', format: 'IG Post + FB Post + Story', topic: 'Veranda Sahl Hasheesh or Marassi featured residence with floor plan & payment schedule.' },
    { day: 'Tuesday', slot: '11:00 & 20:00 EET', pillar: 'Investor ROI & Yield Proof', format: 'LinkedIn + WhatsApp Broadcast', topic: 'Red Sea vs North Coast rental yield & capital appreciation breakdown.' },
    { day: 'Wednesday', slot: '19:30 EET', pillar: 'Verified Secondary / Resale Deal', format: 'IG Story Sequence + Reel', topic: 'Below-market resale spotlight showing instant equity savings & developer NOC protocol.' },
    { day: 'Thursday', slot: '15:00 & 21:30 EET', pillar: 'Weekend Private Tour Push', format: 'IG Reel + FB + WhatsApp CTA', topic: 'Book your private Friday/Saturday site visit across Sahl Hasheesh, North Coast or Cairo.' },
    { day: 'Friday', slot: '16:00 EET', pillar: 'Lifestyle & Architecture', format: 'Sunlit Minimal Photo + Story Poll', topic: 'Turquoise lagoons, coastal architecture & interactive "Which view?" poll sticker.' },
    { day: 'Saturday', slot: '13:00 & 20:00 EET', pillar: 'Multi-Developer Comparison & Q&A', format: 'IG Carousel + LinkedIn Summary', topic: 'Compare 3 curated units side-by-side by budget, delivery & payment plan.' },
  ],
};

const READY_TEMPLATES: Array<{ id: TemplateKey; label: string; hook: string }> = [
  { id: 'lagoon_lifestyle', label: 'Lagoon Lifestyle', hook: 'Wake up to turquoise lagoons & private coastal calm.' },
  { id: 'investor_roi', label: 'Investor ROI Highlight', hook: 'High-yield Red Sea & coastal income backed by strong capital growth.' },
  { id: 'payment_plan', label: 'Flexible Payment Plan', hook: 'Own in Egypt’s premier gated communities with low down payment.' },
  { id: 'resale_deal', label: 'Below-Market Resale', hook: 'Exclusive secondary-market opportunity priced below developer list.' },
  { id: 'weekend_tour', label: 'Private Site Visit', hook: 'Book a curated private tour with JAR REALTY this weekend.' },
  { id: 'launch_teaser', label: 'New Phase Release', hook: 'Priority unit allocation now open through JAR REALTY.' },
];

const CARD_DESIGNS: Array<{ id: CardDesign; label: string; note: string }> = [
  { id: 'split', label: 'Clean Split', note: '100% clear photo top + ivory card' },
  { id: 'glass', label: 'Floating Glass', note: 'Full-bleed photo + bright glass pill' },
  { id: 'gallery', label: 'Gallery Frame', note: 'Editorial ivory frame + crisp photo' },
  { id: 'sunlit', label: 'Sunlit Minimal', note: 'Full-bleed photo + light bottom strip' },
];

const VERANDA_PHOTOS: Array<{ label: string; src: string }> = [
  { label: 'Lagoon Pool', src: '/assets/veranda/gallery/pool-1.jpg' },
  { label: 'Sahl Hasheesh Bay', src: '/assets/veranda/gallery/bay.jpg' },
  { label: 'Aerial Lagoons', src: '/assets/veranda/gallery/aerial-1.jpg' },
  { label: 'Pergola Courtyard', src: '/assets/veranda/gallery/pergola.jpg' },
  { label: 'Coastal Arch', src: '/assets/veranda/gallery/arch-1.jpg' },
  { label: 'Red Sea Horizon', src: '/assets/veranda/gallery/sea-1.jpg' },
];

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) {
  const ir = img.naturalWidth / Math.max(1, img.naturalHeight);
  const dr = dw / Math.max(1, dh);
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  if (ir > dr) {
    sw = img.naturalHeight * dr;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / dr;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export const JarSocialStudio: React.FC<JarSocialStudioProps> = ({ project, unit, currency }) => {
  const [studioMode, setStudioMode] = useState<StudioMode>('brand');
  const [brandCampaign, setBrandCampaign] = useState<BrandCampaignKey>('ai_os_power');
  const [channel, setChannel] = useState<Channel>('instagram');
  const [template, setTemplate] = useState<TemplateKey>('lagoon_lifestyle');
  const [variation, setVariation] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [cardDesign, setCardDesign] = useState<CardDesign>('split');
  const [cardRatio, setCardRatio] = useState<'square' | 'story'>('square');
  const [galleryPickerOpen, setGalleryPickerOpen] = useState(false);

  const photoChoices =
    project.id === 'veranda-sahl-hasheesh'
      ? VERANDA_GALLERY.map((g) => ({ label: g.title, src: g.src }))
      : [{ label: `${project.name} Hero`, src: project.heroImage }];

  const [selectedPhoto, setSelectedPhoto] = useState<string>(photoChoices[0].src);

  useEffect(() => {
    setSelectedPhoto(
      project.id === 'veranda-sahl-hasheesh' ? VERANDA_PHOTOS[0].src : project.heroImage
    );
  }, [project.id, project.heroImage]);

  const price = formatMoney(unit.priceEGP, currency);
  const dp = formatMoney(Math.round(unit.priceEGP * (unit.downPaymentPct / 100)), currency);
  const activeTpl = READY_TEMPLATES.find((t) => t.id === template) || READY_TEMPLATES[0];
  const activeBrand = BRAND_CAMPAIGNS.find((b) => b.id === brandCampaign) || BRAND_CAMPAIGNS[0];

  const downloadBrandCardPng = () => {
    const isStory = cardRatio === 'story';
    const W = 1080;
    const H = isStory ? 1920 : 1080;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Deep luxury navy canvas with subtle bronze accent rules
    ctx.fillStyle = '#111C27';
    ctx.fillRect(0, 0, W, H);

    // Subtle warm radial glow top-right
    const glow = ctx.createRadialGradient(W * 0.85, H * 0.15, 20, W * 0.85, H * 0.15, 520);
    glow.addColorStop(0, 'rgba(193,125,71,0.22)');
    glow.addColorStop(1, 'rgba(17,28,39,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Outer bronze hairline frame
    ctx.strokeStyle = 'rgba(193,125,71,0.35)';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 28);
    ctx.stroke();

    // Top Split-Weight Monolith Wordmark
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 52px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('JAR', 92, 140);
    ctx.fillStyle = '#E0A472';
    ctx.font = '200 46px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('REALTY', 210, 140);
    ctx.fillStyle = '#C17D47';
    ctx.fillRect(92, 160, 48, 3.5);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 18px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('COMMUNITIES, CURATED.', 156, 168);

    // Kicker pill
    const ky = isStory ? 340 : 250;
    drawRoundedRect(ctx, 92, ky, Math.min(W - 184, activeBrand.kicker.length * 14 + 64), 48, 24);
    ctx.fillStyle = 'rgba(193,125,71,0.18)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(224,164,114,0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#F5DEC9';
    ctx.font = '700 20px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(activeBrand.kicker, 120, ky + 31);

    // Headline (wrapped cleanly)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 58px -apple-system, BlinkMacSystemFont, sans-serif';
    const words = activeBrand.headline.split(' ');
    let line = '';
    let y = ky + 130;
    const maxW = W - 184;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, 92, y);
        line = w;
        y += 70;
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, 92, y);
      y += 48;
    }

    // Subline
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 28px -apple-system, BlinkMacSystemFont, sans-serif';
    const subWords = activeBrand.subline.split(' ');
    line = '';
    y += 18;
    for (const w of subWords) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, 92, y);
        line = w;
        y += 40;
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, 92, y);
      y += 56;
    }

    // Feature cards
    activeBrand.bullets.forEach((b) => {
      drawRoundedRect(ctx, 92, y, W - 184, 72, 16);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.fillStyle = '#C17D47';
      ctx.beginPath();
      ctx.arc(124, y + 36, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F8FAFC';
      ctx.font = '600 24px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(b.slice(0, 62), 148, y + 44);
      y += 90;
    });

    // Bottom footer bar
    ctx.strokeStyle = 'rgba(193,125,71,0.5)';
    ctx.beginPath();
    ctx.moveTo(92, H - 140);
    ctx.lineTo(W - 92, H - 140);
    ctx.stroke();

    ctx.fillStyle = '#E0A472';
    ctx.font = '700 24px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('jarrealty.web.app', 92, H - 92);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 20px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('POWERED BY SOS · AI OS', W - 92, H - 92);
    ctx.textAlign = 'left';

    const link = document.createElement('a');
    link.download = `JAR_Realty_${activeBrand.id}_${cardRatio}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const downloadCardPng = () => {
    const isStory = cardRatio === 'story';
    const W = 1080;
    const H = isStory ? 1920 : 1080;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderWithImage = (img: HTMLImageElement | null) => {
      // Base warm ivory background
      ctx.fillStyle = '#FAF7F2';
      ctx.fillRect(0, 0, W, H);

      if (cardDesign === 'split') {
        const imgH = isStory ? Math.round(H * 0.6) : Math.round(H * 0.58);
        if (img) drawCoverImage(ctx, img, 0, 0, W, imgH);

        // Crisp top-left ivory pill
        drawRoundedRect(ctx, 44, 44, 320, 56, 28);
        ctx.fillStyle = 'rgba(255,255,255,0.94)';
        ctx.fill();
        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 22px -apple-system, sans-serif';
        ctx.fillText(activeTpl.label.toUpperCase(), 70, 80);

        // Crisp top-right unit badge
        drawRoundedRect(ctx, W - 240, 44, 196, 56, 28);
        ctx.fillStyle = 'rgba(27,42,56,0.92)';
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#F5DEC9';
        ctx.font = 'bold 24px monospace';
        ctx.fillText(unit.unitNo, W - 142, 80);
        ctx.textAlign = 'left';

        // Copper divider line
        ctx.fillStyle = '#C17D47';
        ctx.fillRect(0, imgH, W, 6);

        // Clean bright ivory lower panel
        const py = imgH + 64;
        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 54px -apple-system, sans-serif';
        ctx.fillText(project.name, 56, py);

        ctx.fillStyle = '#526575';
        ctx.font = '600 28px -apple-system, sans-serif';
        ctx.fillText(`${unit.unitType} · ${unit.buaSqm} m² · ${unit.view}`, 56, py + 46);

        // Price pill on right
        ctx.textAlign = 'right';
        ctx.fillStyle = '#C17D47';
        ctx.font = 'bold 20px -apple-system, sans-serif';
        ctx.fillText('TOTAL UNIT PRICE', W - 56, py - 10);
        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 52px monospace';
        ctx.fillText(price, W - 56, py + 48);
        ctx.textAlign = 'left';

        // Terms strip
        const ty = py + 108;
        drawRoundedRect(ctx, 56, ty, W - 112, 86, 18);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = '#E5D9C3';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 26px -apple-system, sans-serif';
        ctx.fillText(
          `${unit.downPaymentPct}% Down (${dp})   ·   ${unit.installmentYears} Years   ·   Delivery ${unit.delivery}`,
          86,
          ty + 52
        );

        // Footer co-brand bar (Split-Weight Monolith JAR REALTY)
        const fy = H - 62;
        ctx.fillStyle = '#111C27';
        ctx.font = '800 38px -apple-system, sans-serif';
        ctx.fillText('JAR', 56, fy);
        ctx.fillStyle = '#9E6435';
        ctx.font = '200 32px -apple-system, sans-serif';
        ctx.fillText('REALTY', 142, fy);
        ctx.fillStyle = '#C17D47';
        ctx.fillRect(56, fy + 12, 34, 3);
        ctx.fillStyle = '#526575';
        ctx.font = '600 15px -apple-system, sans-serif';
        ctx.fillText('COMMUNITIES, CURATED.', 102, fy + 18);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 22px -apple-system, sans-serif';
        ctx.fillText(`${project.developer.toUpperCase()}  ·  jar-sos.web.app`, W - 56, fy - 2);
        ctx.textAlign = 'left';
      } else if (cardDesign === 'glass') {
        // 100% vivid full-bleed photo
        if (img) drawCoverImage(ctx, img, 0, 0, W, H);

        // Bright white frosted top header bar (Split-Weight Monolith JAR REALTY)
        drawRoundedRect(ctx, 40, 40, W - 80, 92, 22);
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.fill();
        ctx.fillStyle = '#111C27';
        ctx.font = '800 38px -apple-system, sans-serif';
        ctx.fillText('JAR', 74, 96);
        ctx.fillStyle = '#9E6435';
        ctx.font = '200 32px -apple-system, sans-serif';
        ctx.fillText('REALTY', 160, 96);
        ctx.fillStyle = '#C17D47';
        ctx.fillRect(74, 108, 30, 3);
        ctx.fillStyle = '#526575';
        ctx.font = '600 13px -apple-system, sans-serif';
        ctx.fillText('COMMUNITIES, CURATED.', 114, 114);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 24px -apple-system, sans-serif';
        ctx.fillText(project.developer.toUpperCase(), W - 74, 86);
        ctx.fillStyle = '#C17D47';
        ctx.font = 'bold 18px -apple-system, sans-serif';
        ctx.fillText(activeTpl.label.toUpperCase(), W - 74, 114);
        ctx.textAlign = 'left';

        // Compact floating frosted-white bottom card
        const cardH = isStory ? 380 : 310;
        const cardY = H - cardH - 44;
        drawRoundedRect(ctx, 40, cardY, W - 80, cardH, 28);
        ctx.fillStyle = 'rgba(255,255,255,0.93)';
        ctx.fill();

        ctx.fillStyle = '#C17D47';
        ctx.font = 'bold 22px -apple-system, sans-serif';
        ctx.fillText(`${unit.unitNo}  ·  ${project.location.toUpperCase()}`, 80, cardY + 56);

        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 56px -apple-system, sans-serif';
        ctx.fillText(project.name, 80, cardY + 122);

        ctx.fillStyle = '#475569';
        ctx.font = '600 28px -apple-system, sans-serif';
        ctx.fillText(`${unit.unitType} · ${unit.buaSqm} m² · ${unit.view}`, 80, cardY + 168);

        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 54px monospace';
        ctx.fillText(price, 80, cardY + 246);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#526575';
        ctx.font = '600 24px -apple-system, sans-serif';
        ctx.fillText(`${unit.downPaymentPct}% Down · ${unit.installmentYears} Yrs`, W - 80, cardY + 236);
        ctx.fillStyle = '#C17D47';
        ctx.font = 'bold 20px -apple-system, sans-serif';
        ctx.fillText('jar-sos.web.app', W - 80, cardY + 272);
        ctx.textAlign = 'left';
      } else if (cardDesign === 'gallery') {
        // Editorial ivory gallery frame
        ctx.fillStyle = '#FAF7F2';
        ctx.fillRect(0, 0, W, H);

        // Top editorial masthead (Split-Weight Monolith JAR REALTY)
        ctx.fillStyle = '#111C27';
        ctx.font = '800 42px -apple-system, sans-serif';
        ctx.fillText('JAR', 56, 94);
        ctx.fillStyle = '#9E6435';
        ctx.font = '200 36px -apple-system, sans-serif';
        ctx.fillText('REALTY', 150, 94);
        ctx.fillStyle = '#C17D47';
        ctx.fillRect(56, 106, 34, 3);
        ctx.fillStyle = '#526575';
        ctx.font = '600 14px -apple-system, sans-serif';
        ctx.fillText('COMMUNITIES, CURATED.', 102, 112);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 24px -apple-system, sans-serif';
        ctx.fillText(`${project.developer.toUpperCase()} · ${unit.unitNo}`, W - 56, 94);
        ctx.textAlign = 'left';

        // Crisp framed photo (zero overlay)
        const imgX = 56;
        const imgY = 134;
        const imgW = W - 112;
        const imgH = isStory ? H - 560 : H - 450;
        ctx.save();
        drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 24);
        ctx.clip();
        if (img) drawCoverImage(ctx, img, imgX, imgY, imgW, imgH);
        ctx.restore();

        // Clean gallery caption below
        const cy = imgY + imgH + 74;
        ctx.fillStyle = '#C17D47';
        ctx.font = 'bold 22px -apple-system, sans-serif';
        ctx.fillText(activeTpl.label.toUpperCase(), 56, cy - 26);

        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 54px -apple-system, sans-serif';
        ctx.fillText(project.name, 56, cy + 32);

        ctx.fillStyle = '#526575';
        ctx.font = '600 26px -apple-system, sans-serif';
        ctx.fillText(`${unit.unitType} · ${unit.buaSqm} m² · ${unit.downPaymentPct}% Down · ${unit.installmentYears} Yrs`, 56, cy + 80);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 54px monospace';
        ctx.fillText(price, W - 56, cy + 32);
        ctx.fillStyle = '#C17D47';
        ctx.font = '600 22px -apple-system, sans-serif';
        ctx.fillText('Communities, curated.', W - 56, cy + 80);
        ctx.textAlign = 'left';
      } else {
        // Sunlit Minimal: full-bleed untouched top 72%, soft light-dark bottom feather only
        if (img) drawCoverImage(ctx, img, 0, 0, W, H);
        const grad = ctx.createLinearGradient(0, Math.round(H * 0.62), 0, H);
        grad.addColorStop(0, 'rgba(27,42,56,0)');
        grad.addColorStop(0.55, 'rgba(27,42,56,0.58)');
        grad.addColorStop(1, 'rgba(27,42,56,0.86)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, Math.round(H * 0.62), W, H - Math.round(H * 0.62));

        // Top floating white brand badge (Split-Weight Monolith JAR REALTY)
        drawRoundedRect(ctx, 44, 44, 310, 68, 34);
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.fill();
        ctx.fillStyle = '#111C27';
        ctx.font = '800 34px -apple-system, sans-serif';
        ctx.fillText('JAR', 76, 89);
        ctx.fillStyle = '#9E6435';
        ctx.font = '200 28px -apple-system, sans-serif';
        ctx.fillText('REALTY', 156, 89);

        // Bottom clean text
        ctx.fillStyle = '#F5DEC9';
        ctx.font = 'bold 24px -apple-system, sans-serif';
        ctx.fillText(`${project.developer.toUpperCase()}  ·  ${unit.unitNo}`, 56, H - 230);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 62px -apple-system, sans-serif';
        ctx.fillText(project.name, 56, H - 156);

        ctx.fillStyle = '#E2E8F0';
        ctx.font = '600 28px -apple-system, sans-serif';
        ctx.fillText(`${unit.unitType} · ${unit.buaSqm} m² · ${unit.downPaymentPct}% Down · ${unit.installmentYears} Yrs`, 56, H - 104);

        ctx.textAlign = 'right';
        drawRoundedRect(ctx, W - 410, H - 210, 354, 92, 20);
        ctx.fillStyle = '#FAF7F2';
        ctx.fill();
        ctx.fillStyle = '#1B2A38';
        ctx.font = 'bold 44px monospace';
        ctx.fillText(price, W - 82, H - 148);
        ctx.textAlign = 'left';
      }

      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `Jar_Realty_${unit.unitNo}_${cardDesign}_${isStory ? '9x16' : '1x1'}.png`;
      a.click();
    };

    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => renderWithImage(img);
    img.onerror = () => renderWithImage(null);
    img.src = selectedPhoto;
  };

  const hooks = [
    activeTpl.hook,
    `Hand-picked by JAR REALTY: ${project.name} by ${project.developer}.`,
    `Don't just buy square meters—step into ${project.name}'s community.`,
  ];
  const activeHook = hooks[variation % hooks.length];

  const generateCopy = (): string => {
    if (channel === 'facebook') {
      return `🏡 ${activeHook}\n\nDiscover ${project.name} by ${project.developer} in ${project.location}.\n\n✨ Featured Residence (${unit.unitNo}):\n• ${unit.unitType} · ${unit.buaSqm} m² (${unit.view})\n• Total Price: ${price}\n• Payment Plan: ${unit.downPaymentPct}% Down (${dp}) over ${unit.installmentYears} Years\n• Delivery: ${unit.delivery}\n\n💬 Comment "DETAILS" or message JAR REALTY on WhatsApp to receive the official co-branded unit dossier, floor plan, and payment schedule.\n\nJAR REALTY — Communities, curated.\n#JarRealty #${project.name.replace(/\s+/g, '')} #${project.developer.replace(/\s+/g, '')} #EgyptRealEstate`;
    }
    if (channel === 'story') {
      return `📱 9:16 INSTAGRAM / FACEBOOK STORY SEQUENCE (${activeTpl.label})\n\n[SLIDE 1 — Crisp Resort Photo]\nHeadline: ${project.name}\nSub: ${activeHook}\n\n[SLIDE 2 — Unit & Payment Card]\nUnit ${unit.unitNo} · ${unit.unitType} (${unit.buaSqm} m²)\n${price} · ${unit.downPaymentPct}% Down · ${unit.installmentYears} Yrs\n\n[SLIDE 3 — Interactive Poll / CTA Sticker]\nSticker: "Want the full payment plan?" [YES — DM ME]\nFooter: JAR REALTY — Communities, curated.`;
    }
    if (channel === 'whatsapp') {
      return `Hello — sharing a curated opportunity from *JAR REALTY (Communities, curated.)*\n\n*${activeTpl.label}: ${project.name}* by ${project.developer}\n• Unit: *${unit.unitNo}* — ${unit.unitType} (${unit.buaSqm} m² · ${unit.view})\n• Price: *${price}*\n• Terms: *${unit.downPaymentPct}% Down (${dp})* over *${unit.installmentYears} years*\n• Delivery: ${unit.delivery}\n\nReply *PLAN* for the co-branded payment schedule & floor plan.`;
    }
    if (channel === 'linkedin') {
      return `${activeTpl.label} | ${project.name} by ${project.developer}\n\n${activeHook}\n\nFeatured Residence (${unit.unitNo}):\n→ ${unit.unitType} · ${unit.buaSqm} m² · ${unit.view}\n→ ${price} · ${unit.downPaymentPct}% down over ${unit.installmentYears} years\n→ ${project.location}\n\nConnect with JAR REALTY for the co-branded dossier, master plan, and ROI study.\n\n#JarRealty #CommunitiesCurated #RealEstateAdvisory`;
    }
    if (channel === 'reel') {
      return `🎬 15-SECOND REEL / FB REEL SCRIPT — ${project.name}\n\n[0:00–0:03 HOOK]\nVisual: Aerial drone glide over ${project.name}\nVO: "${activeHook}"\n\n[0:03–0:10 SHOWCASE]\nVisual: Poolside + ${unit.unitType} balcony panorama\nText: ${unit.unitNo} · ${unit.buaSqm} m² · ${price} (${unit.downPaymentPct}% Down)\n\n[0:10–0:15 CTA]\nEnd Card: JAR REALTY — Communities, curated.\nVO: "DM '${unit.unitNo}' for the live co-branded payment plan."`;
    }
    return `✨ ${activeHook}\n\n📍 ${project.name} by ${project.developer} (${project.location})\n🏡 Unit ${unit.unitNo}: ${unit.unitType} · ${unit.buaSqm} m² · ${unit.view}\n💎 ${price} · ${unit.downPaymentPct}% Down · ${unit.installmentYears} Years\n\nDM "${unit.unitNo}" for the co-branded JAR REALTY proposal & floor plan.\n\nJAR REALTY — Communities, curated.\n#JarRealty #CommunitiesCurated #${project.name.replace(/\s+/g, '')}`;
  };

  const generateBrandCopy = (): string => {
    const b = activeBrand;
    const angles = [
      b.headline,
      `${b.kicker} — ${b.headline}`,
      `Why discerning buyers choose Jar Realty: ${b.headline}`,
    ];
    const activeHeadline = angles[variation % angles.length];
    const bulletLines = b.bullets.map((x) => `• ${x}`).join('\n');
    if (channel === 'linkedin') {
      return `${activeHeadline}\n\n${b.subline}\n\nAt Jar Realty, we combine curated multi-developer access with SOS — our AI Sales Operating System:\n${bulletLines}\n\n${b.cta}\n\n#JarRealty #CommunitiesCurated #PropTech #EgyptRealEstate #PoweredBySOS`;
    }
    if (channel === 'whatsapp') {
      return `*${activeHeadline}*\n\n${b.subline}\n\n${bulletLines}\n\n${b.cta}\n\n_Jar Realty · Communities, curated. · Powered by SOS AI_`;
    }
    if (channel === 'story') {
      return `📱 9:16 BRAND STORY SEQUENCE (${b.label} · Angle #${(variation % 3) + 1})\n\n[SLIDE 1]\n${b.kicker}\nHeadline: ${activeHeadline}\n\n[SLIDE 2]\n${bulletLines}\n\n[SLIDE 3 — CTA STICKER]\n${b.cta}`;
    }
    if (channel === 'reel') {
      return `🎬 15-SECOND BRAND REEL SCRIPT — ${b.label} (Angle #${(variation % 3) + 1})\n\n[0:00–0:03 HOOK]\nOn-screen: "${activeHeadline}"\n\n[0:03–0:11 VALUE]\n${bulletLines}\n\n[0:11–0:15 END CARD]\nJAR REALTY — Communities, curated. · Powered by SOS AI\nCTA: ${b.cta}`;
    }
    return `✨ ${activeHeadline}\n\n${b.subline}\n\n${bulletLines}\n\n👉 ${b.cta}\n\nJar Realty — Communities, curated. · Powered by SOS AI\n#JarRealty #CommunitiesCurated #EgyptRealEstate #RedSeaRealEstate #NorthCoastEgypt`;
  };

  const output = studioMode === 'brand' ? generateBrandCopy() : generateCopy();

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-white border border-[#E7DEC8] p-6 shadow-xs flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B2A38] text-[#F5DEC9] text-[11px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#E0A472]" />
              <span>JAR REALTY · AI Social &amp; Campaign Studio</span>
            </div>
            <h2 className="text-2xl font-bold text-[#1B2A38] mt-2">
              {studioMode === 'brand'
                ? 'JAR REALTY Corporate & AI OS Campaigns'
                : studioMode === 'playbook'
                ? '24/7 JAR REALTY Marketing Playbook'
                : 'Bright Photo-Forward Unit Cards & Social Posts'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {studioMode === 'brand'
                ? 'Dedicated company posts highlighting JAR REALTY, SOS AI Operating System, curated multi-developer advisory & verified resale.'
                : studioMode === 'playbook'
                ? 'Always-on weekly schedule: who to target, what to publish, and peak Cairo, GCC & European posting windows.'
                : `4 crisp photo-visible layouts for ${project.name} (${unit.unitNo}) ready for Instagram, Facebook, Stories & WhatsApp.`}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {studioMode !== 'playbook' && (
              <>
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
              </>
            )}
          </div>
        </div>

        {/* Studio Mode Switcher */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E7DEC8]/70">
          {(
            [
              { id: 'brand' as StudioMode, label: 'JAR REALTY · Brand & AI OS' },
              { id: 'projects' as StudioMode, label: 'Projects & Units Studio' },
              { id: 'playbook' as StudioMode, label: '24/7 Marketing Playbook' },
            ]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStudioMode(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer border transition-colors ${
                studioMode === tab.id
                  ? 'bg-[#1B2A38] text-[#F5DEC9] border-[#1B2A38]'
                  : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8] hover:border-[#C17D47]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {studioMode === 'playbook' ? (
        <div className="space-y-5">
          {/* Target Audiences */}
          <div className="rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#C17D47]">
              1. Who to Target &amp; Peak Windows (Cairo · GCC · Europe)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MARKETING_24_7_PLAN.audiences.map((a) => (
                <div key={a.name} className="rounded-xl bg-[#FAF7F2] border border-[#E7DEC8] p-4 space-y-1.5">
                  <div className="font-bold text-sm text-[#1B2A38]">{a.name}</div>
                  <div className="text-[11px] font-semibold text-[#C17D47]">
                    {a.channels} · Best Time: {a.peakTimes}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{a.angle}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 7-Day Always-On Cadence */}
          <div className="rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#C17D47]">
              2. 7-Day Always-On Content Calendar (What to Post &amp; When)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E7DEC8] text-[10px] uppercase tracking-wider text-slate-500">
                    <th className="py-2.5 px-3">Day</th>
                    <th className="py-2.5 px-3">Posting Window</th>
                    <th className="py-2.5 px-3">Pillar</th>
                    <th className="py-2.5 px-3">Format</th>
                    <th className="py-2.5 px-3">Post Topic &amp; Angle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2ECE0]">
                  {MARKETING_24_7_PLAN.weeklyCadence.map((row) => (
                    <tr key={row.day}>
                      <td className="py-2.5 px-3 font-bold text-[#1B2A38] whitespace-nowrap">{row.day}</td>
                      <td className="py-2.5 px-3 font-mono-num text-[#C17D47] whitespace-nowrap">{row.slot}</td>
                      <td className="py-2.5 px-3 font-semibold text-[#1B2A38]">{row.pillar}</td>
                      <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">{row.format}</td>
                      <td className="py-2.5 px-3 text-slate-700">{row.topic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : studioMode === 'brand' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Controls for Brand Mode */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">Channel Format</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'instagram' as Channel, label: 'Instagram Post', icon: Instagram },
                  { id: 'facebook' as Channel, label: 'Facebook Post', icon: Facebook },
                  { id: 'story' as Channel, label: 'IG & FB Story', icon: Smartphone },
                  { id: 'reel' as Channel, label: 'Reel Script', icon: Video },
                  { id: 'whatsapp' as Channel, label: 'WhatsApp', icon: MessageCircle },
                  { id: 'linkedin' as Channel, label: 'LinkedIn', icon: Linkedin },
                ].map((c) => {
                  const Icon = c.icon;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setChannel(c.id);
                        setCardRatio(c.id === 'story' || c.id === 'reel' ? 'story' : 'square');
                      }}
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
                Company &amp; AI OS Campaigns
              </div>
              <div className="space-y-1.5">
                {BRAND_CAMPAIGNS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBrandCampaign(b.id)}
                    className={`w-full p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      brandCampaign === b.id
                        ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8] hover:border-[#C17D47]'
                    }`}
                  >
                    <div className="text-xs font-bold">{b.label}</div>
                    <div className={`text-[10px] mt-0.5 truncate ${brandCampaign === b.id ? 'text-[#F5DEC9]' : 'text-slate-500'}`}>
                      {b.headline}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Preview & Copy for Brand Mode */}
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C17D47]">
                  <Image className="w-4 h-4" /> JAR REALTY BRAND CARD · {cardRatio === 'story' ? '9:16' : '1:1'}
                </div>
                <div className="flex items-center gap-2">
                  {(['square', 'story'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setCardRatio(r)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                        cardRatio === r
                          ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                          : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                      }`}
                    >
                      {r === 'square' ? '1:1 Feed' : '9:16 Story'}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={downloadBrandCardPng}
                    className="px-3.5 py-1.5 rounded-lg bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Download Brand PNG
                  </button>
                </div>
              </div>

              {/* Live Brand Card Preview */}
              <div className="rounded-2xl bg-[#111C27] text-white border border-[#C17D47]/40 p-6 sm:p-8 space-y-5">
                <div>
                  <div className="inline-flex items-baseline gap-2 leading-none">
                    <span className="text-2xl font-extrabold tracking-[0.14em] text-white">JAR</span>
                    <span className="text-xl font-extralight tracking-[0.2em] text-[#E0A472]">REALTY</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="w-7 h-[1.5px] bg-[#C17D47] inline-block" />
                    <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-slate-400">
                      Communities, curated.
                    </span>
                  </div>
                </div>

                <div className="inline-block px-3 py-1 rounded-full bg-[#C17D47]/20 border border-[#E0A472]/40 text-[10px] font-bold uppercase tracking-widest text-[#F5DEC9]">
                  {activeBrand.kicker}
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">{activeBrand.headline}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{activeBrand.subline}</p>
                </div>

                <div className="space-y-2">
                  {activeBrand.bullets.map((b, i) => (
                    <div key={i} className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-xs text-slate-100 flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-[#C17D47] shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#C17D47]/40 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#E0A472]">jarrealty.web.app</span>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    Powered by SOS · AI OS
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C17D47]">
                  Ready-to-Publish {channel.toUpperCase()} Copy
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(output);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1800);
                  }}
                  className="px-3 py-1 rounded-lg bg-[#FAF7F2] border border-[#E7DEC8] text-xs font-bold text-[#1B2A38] cursor-pointer"
                >
                  {copied ? 'Copied!' : 'Copy Text'}
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#1B2A38] bg-[#FAF7F2] border border-[#E7DEC8] rounded-xl p-4 leading-relaxed">
                {output}
              </pre>
            </div>
          </div>
        </div>
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Controls */}
        <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E7DEC8] p-5 space-y-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">Channel Format</div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'instagram' as Channel, label: 'Instagram Post', icon: Instagram },
                { id: 'facebook' as Channel, label: 'Facebook Post', icon: Facebook },
                { id: 'story' as Channel, label: 'IG & FB Story (9:16)', icon: Smartphone },
                { id: 'reel' as Channel, label: 'Reel Script (9:16)', icon: Video },
                { id: 'whatsapp' as Channel, label: 'WhatsApp', icon: MessageCircle },
                { id: 'linkedin' as Channel, label: 'LinkedIn', icon: Linkedin },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setChannel(c.id);
                      if (c.id === 'story' || c.id === 'reel') {
                        setCardRatio('story');
                        setCardDesign('glass');
                      } else if (c.id === 'facebook') {
                        setCardRatio('square');
                        setCardDesign('gallery');
                      } else if (c.id === 'whatsapp') {
                        setCardRatio('square');
                        setCardDesign('split');
                      } else if (c.id === 'linkedin') {
                        setCardRatio('square');
                        setCardDesign('sunlit');
                      } else {
                        setCardRatio('square');
                        setCardDesign('split');
                      }
                    }}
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
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-[#C17D47]" /> Bright Card Layout (Zero Dark Filter)
            </div>
            <div className="grid grid-cols-2 gap-2">
              {CARD_DESIGNS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setCardDesign(d.id)}
                  className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    cardDesign === d.id
                      ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                      : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8] hover:border-[#C17D47]'
                  }`}
                >
                  <div className="text-xs font-bold">{d.label}</div>
                  <div className={`text-[10px] mt-0.5 ${cardDesign === d.id ? 'text-[#F5DEC9]' : 'text-slate-500'}`}>
                    {d.note}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {photoChoices.length > 1 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Selected Photo ({photoChoices.length} Available)
                </div>
                <button
                  type="button"
                  onClick={() => setGalleryPickerOpen(true)}
                  className="px-2.5 py-1 rounded-lg bg-[#1B2A38] text-[#F5DEC9] text-[10.5px] font-bold cursor-pointer hover:bg-[#25384a]"
                >
                  Choose from Gallery ({photoChoices.length})
                </button>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {photoChoices.slice(0, 6).map((p) => (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => setSelectedPhoto(p.src)}
                    className={`rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                      selectedPhoto === p.src ? 'border-[#C17D47] ring-2 ring-[#C17D47]/30' : 'border-transparent'
                    }`}
                    title={p.label}
                  >
                    <img src={p.src} alt={p.label} className="w-full h-12 object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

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
                <Image className="w-4 h-4" /> {channel.toUpperCase()} · {cardRatio === 'story' ? '9:16' : '1:1'} Preview
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['square', 'story'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setCardRatio(r)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                      cardRatio === r
                        ? 'bg-[#1B2A38] text-white border-[#1B2A38]'
                        : 'bg-[#FAF7F2] text-[#1B2A38] border-[#E7DEC8]'
                    }`}
                  >
                    {r === 'square' ? '1:1 Square' : '9:16 Story'}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={downloadCardPng}
                  className="px-3 py-1.5 rounded-lg bg-[#C17D47] hover:bg-[#a96937] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download HD PNG
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              {/* DESIGN 1: CLEAN SPLIT (100% Clear Photo Top + Crisp Ivory Bottom) */}
              {cardDesign === 'split' && (
                <div
                  className={`w-full ${
                    cardRatio === 'story' ? 'max-w-[280px] aspect-[9/16]' : 'max-w-[380px] aspect-square'
                  } rounded-2xl overflow-hidden flex flex-col border border-[#DFD1BE] shadow-lg bg-[#FAF7F2]`}
                >
                  <div className="relative flex-[1.35] overflow-hidden">
                    <img src={selectedPhoto} alt={project.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#1B2A38] text-[9.5px] font-bold uppercase tracking-wider shadow-xs">
                      {activeTpl.label}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#1B2A38]/90 text-[#F5DEC9] text-[10px] font-mono-num font-bold">
                      {unit.unitNo}
                    </span>
                  </div>
                  <div className="h-[3px] bg-[#C17D47]" />
                  <div className="p-4 flex-1 flex flex-col justify-between bg-[#FAF7F2] text-[#1B2A38]">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-base font-bold leading-tight">{project.name}</div>
                        <div className="text-[10.5px] text-slate-600 mt-0.5">
                          {unit.unitType} · {unit.buaSqm} m² · {unit.view}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#C17D47]">Unit Price</div>
                        <div className="font-mono-num text-sm font-bold text-[#1B2A38]">{price}</div>
                      </div>
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5D9C3] px-2.5 py-1.5 text-[10px] font-semibold text-[#1B2A38] flex items-center justify-between">
                      <span>{unit.downPaymentPct}% Down ({dp})</span>
                      <span>{unit.installmentYears} Yrs · {unit.delivery}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-[#E5D9C3] text-[9.5px]">
                      <span className="font-bold">
                        Jar<span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C17D47] mx-0.5" />
                        <span className="font-semibold tracking-[0.2em] text-slate-500 text-[8px]">REALTY</span>
                      </span>
                      <span className="font-bold uppercase tracking-wider text-slate-500">{project.developer}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* DESIGN 2: FLOATING GLASS (100% Full-Bleed Crisp Photo + Bright Frosted Pill) */}
              {cardDesign === 'glass' && (
                <div
                  className={`w-full ${
                    cardRatio === 'story' ? 'max-w-[280px] aspect-[9/16]' : 'max-w-[380px] aspect-square'
                  } rounded-2xl overflow-hidden relative border border-[#DFD1BE] shadow-lg`}
                >
                  <img src={selectedPhoto} alt={project.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-x-3 top-3 rounded-xl bg-white/92 backdrop-blur-md px-3 py-2 flex items-center justify-between shadow-xs">
                    <div className="inline-flex items-baseline gap-1 leading-none">
                      <span className="text-sm font-bold text-[#1B2A38]">
                        Jar<span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C17D47] ml-0.5" />
                      </span>
                      <span className="text-[7.5px] font-semibold tracking-[0.22em] text-slate-500 uppercase">REALTY</span>
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#1B2A38]">{project.developer}</span>
                  </div>

                  <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/93 backdrop-blur-md p-3.5 shadow-md text-[#1B2A38]">
                    <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-[#C17D47]">
                      <span>{activeTpl.label}</span>
                      <span className="font-mono-num text-[#1B2A38]">{unit.unitNo}</span>
                    </div>
                    <div className="text-base font-bold leading-tight mt-0.5">{project.name}</div>
                    <div className="text-[10.5px] text-slate-600">
                      {unit.unitType} · {unit.buaSqm} m² · {unit.view}
                    </div>
                    <div className="mt-2 pt-2 border-t border-[#E7DEC8] flex items-baseline justify-between">
                      <span className="font-mono-num text-base font-bold text-[#1B2A38]">{price}</span>
                      <span className="text-[10px] font-semibold text-slate-600">
                        {unit.downPaymentPct}% Down · {unit.installmentYears} Yrs
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* DESIGN 3: GALLERY FRAME (Editorial Polaroid Border + 100% Untouched Photo) */}
              {cardDesign === 'gallery' && (
                <div
                  className={`w-full ${
                    cardRatio === 'story' ? 'max-w-[280px] aspect-[9/16]' : 'max-w-[380px] aspect-square'
                  } rounded-2xl p-3.5 bg-[#FAF7F2] border border-[#DFD1BE] shadow-lg flex flex-col justify-between text-[#1B2A38]`}
                >
                  <div className="flex items-center justify-between pb-2">
                    <div className="inline-flex items-baseline gap-1 leading-none">
                      <span className="text-base font-bold">
                        Jar<span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C17D47] ml-0.5" />
                      </span>
                      <span className="text-[8px] font-semibold tracking-[0.22em] text-slate-500 uppercase">REALTY</span>
                    </div>
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-600">
                      {project.developer} · {unit.unitNo}
                    </span>
                  </div>

                  <div className="flex-1 rounded-xl overflow-hidden border border-[#E5D9C3]">
                    <img src={selectedPhoto} alt={project.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="pt-2.5 flex items-end justify-between gap-2">
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-widest text-[#C17D47]">{activeTpl.label}</div>
                      <div className="text-base font-bold leading-tight">{project.name}</div>
                      <div className="text-[10px] text-slate-600">
                        {unit.unitType} · {unit.buaSqm} m² · {unit.downPaymentPct}% Down
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono-num text-sm font-bold text-[#1B2A38]">{price}</div>
                      <div className="text-[9px] text-[#C17D47] font-semibold">Communities, curated.</div>
                    </div>
                  </div>
                </div>
              )}

              {/* DESIGN 4: SUNLIT MINIMAL (Untouched Top 72% Photo + Soft Bottom Feather Only) */}
              {cardDesign === 'sunlit' && (
                <div
                  className={`w-full ${
                    cardRatio === 'story' ? 'max-w-[280px] aspect-[9/16]' : 'max-w-[380px] aspect-square'
                  } rounded-2xl overflow-hidden relative border border-[#DFD1BE] shadow-lg`}
                >
                  <img src={selectedPhoto} alt={project.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#1B2A38]/85 via-[#1B2A38]/45 to-transparent" />
                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-xs shadow-xs inline-flex items-baseline gap-1 leading-none">
                    <span className="text-sm font-bold text-[#1B2A38]">
                      Jar<span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C17D47] ml-0.5" />
                    </span>
                    <span className="text-[7.5px] font-semibold tracking-[0.22em] text-slate-500 uppercase">REALTY</span>
                  </div>
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white">
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-widest text-[#F5DEC9]">
                        {project.developer} · {unit.unitNo}
                      </div>
                      <div className="text-lg font-bold leading-tight">{project.name}</div>
                      <div className="text-[10.5px] text-slate-100">
                        {unit.unitType} · {unit.buaSqm} m² · {unit.downPaymentPct}% Down
                      </div>
                    </div>
                    <div className="px-2.5 py-1.5 rounded-xl bg-[#FAF7F2] text-[#1B2A38] font-mono-num text-xs font-bold shrink-0 shadow-xs">
                      {price}
                    </div>
                  </div>
                </div>
              )}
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
      )}

      {/* Full Gallery Picker Modal */}
      {galleryPickerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F1822]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setGalleryPickerOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[85vh] overflow-hidden flex flex-col border border-[#E7DEC8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#1B2A38] text-white flex items-center justify-between">
              <div className="font-bold text-sm">
                Choose Photo from Gallery ({photoChoices.length} Resort Images)
              </div>
              <button
                type="button"
                onClick={() => setGalleryPickerOpen(false)}
                className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
              >
                Done
              </button>
            </div>
            <div className="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-3">
              {photoChoices.map((p) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => {
                    setSelectedPhoto(p.src);
                    setGalleryPickerOpen(false);
                  }}
                  className={`rounded-xl overflow-hidden border-2 text-left cursor-pointer transition-all ${
                    selectedPhoto === p.src
                      ? 'border-[#C17D47] ring-2 ring-[#C17D47]/30'
                      : 'border-[#E7DEC8] hover:border-[#C17D47]'
                  }`}
                >
                  <img src={p.src} alt={p.label} className="w-full h-32 object-cover" />
                  <div className="p-2 text-[11px] font-bold text-[#1B2A38] truncate">{p.label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
