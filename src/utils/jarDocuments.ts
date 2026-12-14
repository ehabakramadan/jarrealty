import { CurrencyCode, JarProject, JarUnit, formatMoney } from '../data/jarProjects';
import { openHtmlInSameWindow } from './sameWindowModal';

const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function baseCss(): string {
  return `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background: #f3efe7; color: #1B2A38; padding: 20px; font-size: 10.5px; line-height: 1.45;
    }
    .sheet {
      width: 210mm; min-height: 294mm; margin: 0 auto; background: #fff;
      padding: 14mm 15mm; box-shadow: 0 10px 30px rgba(27,42,56,0.12);
      display: flex; flex-direction: column; justify-content: space-between;
    }
    .lh {
      display: flex; justify-content: space-between; align-items: flex-start;
      border-bottom: 2px solid #C17D47; padding-bottom: 10px; margin-bottom: 14px;
    }
    .jar-mark { display: inline-flex; align-items: baseline; gap: 7px; }
    .jar-j { font-size: 26px; font-weight: 700; letter-spacing: -0.035em; color: #1B2A38; line-height: 1; }
    .jar-dot { display: inline-block; width: 6px; height: 6px; border-radius: 9999px; background: #C17D47; margin-left: 1px; }
    .jar-realty { font-size: 9.5px; font-weight: 700; letter-spacing: 0.28em; color: #526575; text-transform: uppercase; }
    .jar-slogan { font-size: 8.5px; color: #8F5B30; font-weight: 600; margin-top: 3px; letter-spacing: 0.04em; }
    .dev-right { text-align: right; }
    .dev-name { font-size: 13px; font-weight: 700; color: #1B2A38; letter-spacing: 0.06em; text-transform: uppercase; }
    .dev-proj { font-size: 9.5px; color: #C17D47; font-weight: 700; margin-top: 2px; }
    .doc-ref { font-family: 'JetBrains Mono', monospace; font-size: 8.5px; color: #64748b; margin-top: 3px; }
    .sec { font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #1B2A38; background: #FAF7F2; border-left: 3px solid #C17D47; padding: 5px 9px; margin: 11px 0 7px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .field { border: 1px solid #E7DFD1; border-radius: 6px; padding: 6px 8px; background: #FCFBFA; }
    .lbl { font-size: 7.5px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; font-weight: 600; }
    .val { font-size: 10.5px; font-weight: 700; color: #1B2A38; margin-top: 2px; }
    .mono { font-family: 'JetBrains Mono', monospace; }
    table { width: 100%; border-collapse: collapse; font-size: 9.5px; margin-top: 6px; }
    th { background: #1B2A38; color: #F5DEC9; padding: 6px 8px; text-align: left; font-size: 8px; text-transform: uppercase; letter-spacing: 0.08em; }
    td { padding: 5.5px 8px; border-bottom: 1px solid #ECE6DB; }
    .r { text-align: right; }
    .foot { margin-top: 14px; border-top: 1.5px solid #C17D47; padding-top: 6px; display: flex; justify-content: space-between; font-size: 8.2px; color: #64748b; }
    @media print { body { background: #fff; padding: 0; } .sheet { box-shadow: none; width: 100%; min-height: auto; } }
  `;
}

function coBrandedHeader(project: JarProject, docType: string, refNo: string): string {
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  return `
    <div class="lh">
      <div>
        <div class="jar-mark">
          <span class="jar-j">Jar<span class="jar-dot"></span></span>
          <span class="jar-realty">REALTY</span>
        </div>
        <div class="jar-slogan">Communities, curated. · Powered by SOS</div>
      </div>
      <div class="dev-right">
        <div class="dev-name">${esc(project.developer)}</div>
        <div class="dev-proj">${esc(project.name)} · ${esc(docType)}</div>
        <div class="doc-ref">Ref: ${esc(refNo)} · ${esc(today)}</div>
      </div>
    </div>`;
}

export function openJarUnitDocument(params: {
  project: JarProject;
  unit: JarUnit;
  currency: CurrencyCode;
  docType: 'Unit Proposal & Offer' | 'Official Payment Plan' | '1-Page Unit Data Sheet';
  clientName?: string;
  downPaymentPct?: number;
  years?: number;
}) {
  const { project, unit, currency, docType } = params;
  const dpPct = params.downPaymentPct ?? unit.downPaymentPct;
  const years = params.years ?? unit.installmentYears;
  const dpEGP = Math.round(unit.priceEGP * (dpPct / 100));
  const remEGP = unit.priceEGP - dpEGP;
  const quarters = Math.max(1, years * 4);
  const quarterlyEGP = Math.round(remEGP / quarters);
  const refNo = `JAR-${unit.unitNo}-${new Date().getFullYear()}`;

  const rows = [
    { step: '01', label: `Reservation & Contract Down Payment (${dpPct}%)`, timing: 'On Signing', pct: `${dpPct}%`, amt: formatMoney(dpEGP, currency) },
    { step: '02', label: `${quarters} Equal Quarterly Installments (${years} Years)`, timing: 'Quarterly', pct: `${100 - dpPct}%`, amt: `${formatMoney(quarterlyEGP, currency)} / qtr` },
    { step: '03', label: 'Maintenance Deposit (Indicative 8%)', timing: '6 Months Pre-Delivery', pct: '8%', amt: formatMoney(Math.round(unit.priceEGP * 0.08), currency) },
  ];

  const html = `<!doctype html><html><head><meta charset="utf-8" /><title>${esc(docType)} — ${esc(unit.unitNo)}</title>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
    <style>${baseCss()}</style></head><body>
    <section class="sheet">
      <div>
        ${coBrandedHeader(project, docType, refNo)}
        ${
          params.clientName
            ? `<div class="field" style="margin-bottom:8px;background:#FAF7F2;border-color:#DFD1BE;"><div class="lbl">Prepared Exclusively For</div><div class="val">${esc(params.clientName)}</div></div>`
            : ''
        }
        <div class="sec">1. Curated Community &amp; Unit Summary</div>
        <div class="grid-4">
          <div class="field"><div class="lbl">Community</div><div class="val">${esc(project.name)}</div></div>
          <div class="field"><div class="lbl">Developer</div><div class="val">${esc(project.developer)}</div></div>
          <div class="field"><div class="lbl">Unit Code</div><div class="val mono">${esc(unit.unitNo)}</div></div>
          <div class="field"><div class="lbl">Building / Cluster</div><div class="val">${esc(unit.building)}</div></div>
          <div class="field"><div class="lbl">Unit Type</div><div class="val">${esc(unit.unitType)}</div></div>
          <div class="field"><div class="lbl">Floor &amp; View</div><div class="val">${esc(unit.floor)} · ${esc(unit.view)}</div></div>
          <div class="field"><div class="lbl">Built-Up Area</div><div class="val mono">${unit.buaSqm} m²${unit.gardenOrRoofSqm ? ` + ${unit.gardenOrRoofSqm} m²` : ''}</div></div>
          <div class="field" style="background:#FAF3EB;border-color:#C17D47;"><div class="lbl">Total Price</div><div class="val mono" style="color:#8F5B30;">${esc(formatMoney(unit.priceEGP, currency))}</div></div>
        </div>

        <div class="sec">2. Payment Plan Breakdown (${dpPct}% Down · ${years} Years)</div>
        <table>
          <thead><tr><th>#</th><th>Installment Description</th><th>Timing</th><th class="r">%</th><th class="r">Amount (${esc(currency)})</th></tr></thead>
          <tbody>
            ${rows
              .map(
                (r) =>
                  `<tr><td class="mono">${r.step}</td><td>${esc(r.label)}</td><td>${esc(r.timing)}</td><td class="r mono">${r.pct}</td><td class="r mono"><strong>${esc(r.amt)}</strong></td></tr>`
              )
              .join('')}
          </tbody>
        </table>

        <div class="sec">3. Community Highlights &amp; Finishing Standards</div>
        <div class="grid-2">
          <div class="field">
            <div class="lbl">Master Plan Highlights</div>
            <ul style="margin-top:4px;padding-left:14px;font-size:9.2px;color:#334155;">
              ${project.masterPlanNotes.map((n) => `<li style="margin-bottom:3px;">${esc(n)}</li>`).join('')}
            </ul>
          </div>
          <div class="field">
            <div class="lbl">Finishing Specifications</div>
            <ul style="margin-top:4px;padding-left:14px;font-size:9.2px;color:#334155;">
              ${project.finishingSpecs.map((s) => `<li style="margin-bottom:3px;"><strong>${esc(s.category)}:</strong> ${esc(s.detail)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>

      <div class="foot">
        <span><strong>Jar. REALTY</strong> · Communities, curated. · Authorized Brokerage Partner for ${esc(project.developer)}</span>
        <span class="mono">${esc(docType)} · Delivery ${esc(unit.delivery)}</span>
      </div>
    </section>
    </body></html>`;

  openHtmlInSameWindow(`${docType} — ${project.name} (${unit.unitNo})`, html);
}
