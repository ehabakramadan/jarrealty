import { CurrencyCode, JarProject, JarUnit, formatMoney } from '../data/jarProjects';
import { VERANDA_FULL_SPECS } from '../data/verandaShowcaseData';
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
    .jar-mark { display: inline-flex; align-items: baseline; gap: 7px; line-height: 1; height: 24px; }
    .jar-j { font-size: 23px; font-weight: 800; letter-spacing: 0.14em; color: #111C27; line-height: 1; }
    .jar-realty { font-size: 21px; font-weight: 200; letter-spacing: 0.2em; color: #9E6435; text-transform: uppercase; line-height: 1; }
    .jar-subrow { display: flex; align-items: center; gap: 7px; margin-top: 5px; height: 12px; }
    .jar-bar { width: 24px; height: 1.5px; background: #C17D47; display: inline-block; }
    .jar-slogan { font-size: 8.5px; color: #64748b; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; line-height: 1; }
    .dev-right { text-align: right; }
    .dev-name { font-size: 16px; font-weight: 400; color: #111C27; letter-spacing: 0.06em; text-transform: uppercase; line-height: 1; height: 24px; display: flex; align-items: flex-end; justify-content: flex-end; }
    .dev-proj { font-size: 8.5px; color: #9E6435; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; margin-top: 5px; height: 12px; line-height: 1; display: flex; align-items: center; justify-content: flex-end; }
    .doc-ref { font-family: 'JetBrains Mono', monospace; font-size: 8px; color: #94a3b8; margin-top: 4px; }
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
    .foot { margin-top: 14px; border-top: 1.5px solid #C17D47; padding-top: 7px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; font-size: 8px; color: #64748b; }
    .foot-left { text-align: left; }
    .foot-center { text-align: center; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #111C27; font-size: 7.8px; }
    .foot-right { text-align: right; }
    @media print { body { background: #fff; padding: 0; } .sheet { box-shadow: none; width: 100%; min-height: auto; } }
  `;
}

function coBrandedHeader(project: JarProject, docType: string, refNo: string): string {
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  return `
    <div class="lh">
      <div>
        <div class="jar-mark">
          <span class="jar-j">JAR</span>
          <span class="jar-realty">REALTY</span>
        </div>
        <div class="jar-subrow">
          <span class="jar-bar"></span>
          <span class="jar-slogan">Communities, curated.</span>
        </div>
      </div>
      <div class="dev-right">
        <div class="dev-name">${esc(project.developer)}</div>
        <div class="dev-proj">${esc(project.name)} · ${esc(docType)}</div>
        <div class="doc-ref">Ref: ${esc(refNo)} · ${esc(today)}</div>
      </div>
    </div>`;
}


const REGION_DESTINATIONS: Record<string, { blurb: string; pills: string[] }> = {
  'Red Sea': {
    blurb:
      'Egypt’s Red Sea coast pairs warm turquoise water and protected coral reefs with year-round sunshine, a resort lifestyle and strong second-home and rental demand.',
    pills: ['Year-Round Sunshine', 'Coral Reefs & Diving', 'Beachfront Living', 'Resort Lifestyle', 'Airport Access', 'Rental Demand'],
  },
  'North Coast': {
    blurb:
      'The Mediterranean North Coast is Egypt’s premier summer destination: white-sand beaches, clear water and a fast-growing portfolio of master-planned seaside communities.',
    pills: ['Mediterranean Beaches', 'Marina & Promenades', 'Golf & Leisure', 'Summer Lifestyle', 'Highway Access', 'Master-Planned'],
  },
  'New Cairo': {
    blurb:
      'New Cairo is the capital’s leading growth corridor, with international schools, business districts, shopping and well-established gated communities close to the ring road and airport.',
    pills: ['Business Districts', 'International Schools', 'Retail & Dining', 'Gated Communities', 'Ring Road Access', 'Green Spaces'],
  },
};

function overviewBoxesHtml(project: JarProject): string {
  const dest = REGION_DESTINATIONS[project.region] || REGION_DESTINATIONS['Red Sea'];
  const pills = (list: string[]) =>
    list.map((x) => `<span class="ov-pill">${esc(x)}</span>`).join('');
  const projectPills = [project.landArea, project.badge.split('·')[0].trim(), project.developer, project.region]
    .filter(Boolean)
    .slice(0, 6);
  return `
    <div class="ov-grid">
      <div class="ov-card" style="background:#FAF3EB;border-color:#E7CDB0;">
        <div class="ov-img" style="background-image:url('${esc(project.heroImage)}');background-position:center bottom;"></div>
        <div class="ov-body">
          <div class="ov-tag">The Destination</div>
          <div class="ov-h">${esc(project.location)}</div>
          <p class="ov-p">${esc(dest.blurb)}</p>
          <div class="ov-pills">${pills(dest.pills)}</div>
        </div>
      </div>
      <div class="ov-card" style="background:#F6F8FA;border-color:#D5DEE6;">
        <div class="ov-img" style="background-image:url('${esc(project.heroImage)}');background-position:center top;"></div>
        <div class="ov-body">
          <div class="ov-tag">The Project</div>
          <div class="ov-h">${esc(project.name)}</div>
          <p class="ov-p">${esc(project.description)}</p>
          <div class="ov-pills">${pills(projectPills)}</div>
        </div>
      </div>
    </div>`;
}

const OVERVIEW_CSS = `
  .ov-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;}
  .ov-card{border:1px solid #DFD1BE;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;}
  .ov-img{height:92px;background-size:cover;border-bottom:1px solid rgba(0,0,0,0.08);}
  .ov-body{padding:8px 10px 9px;display:flex;flex-direction:column;gap:3px;}
  .ov-tag{font-size:7.6px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#C17D47;}
  .ov-h{font-size:12.5px;font-weight:700;color:#1B2A38;line-height:1.2;}
  .ov-p{font-size:8.6px;line-height:1.4;color:#475569;margin:0;}
  .ov-pills{display:flex;flex-wrap:wrap;gap:3px;margin-top:3px;}
  .ov-pill{font-size:7.4px;font-weight:600;color:#8F5B30;background:#fff;border:1px solid #E7CDB0;border-radius:999px;padding:1.5px 6px;}
`;

export function openJarUnitDocument(params: {
  project: JarProject;
  unit: JarUnit;
  currency: CurrencyCode;
  docType: 'Unit Proposal & Offer' | 'Official Payment Plan' | 'Unit Data Sheet';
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
  const isProposal = docType === 'Unit Proposal & Offer';
  const partLabel = (n: number, base: string) => (isProposal ? `Part ${n} — ${base}` : `${n}. ${base}`);

  const rows = [
    { step: '01', label: `Reservation & Contract Down Payment (${dpPct}%)`, timing: 'On Signing', pct: `${dpPct}%`, amt: formatMoney(dpEGP, currency) },
    { step: '02', label: `${quarters} Equal Quarterly Installments (${years} Years)`, timing: 'Quarterly', pct: `${100 - dpPct}%`, amt: `${formatMoney(quarterlyEGP, currency)} / qtr` },
    { step: '03', label: 'Maintenance Deposit (Indicative 8%)', timing: '6 Months Pre-Delivery', pct: '8%', amt: formatMoney(Math.round(unit.priceEGP * 0.08), currency) },
  ];

  const html = `<!doctype html><html><head><meta charset="utf-8" /><title>${esc(docType)} — ${esc(unit.unitNo)}</title>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
    <style>${baseCss()}${isProposal ? OVERVIEW_CSS : ''}</style></head><body>
    <section class="sheet">
      <div>
        ${coBrandedHeader(project, docType, refNo)}
        ${
          params.clientName
            ? `<div class="field" style="margin-bottom:8px;background:#FAF7F2;border-color:#DFD1BE;"><div class="lbl">Prepared Exclusively For</div><div class="val">${esc(params.clientName)}</div></div>`
            : ''
        }
        ${isProposal ? overviewBoxesHtml(project) : ''}
        <div class="sec">${esc(partLabel(1, 'Unit Summary'))}</div>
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

        <div class="sec">${esc(partLabel(2, `Payment Plan Breakdown (${dpPct}% Down · ${years} Years)`))}</div>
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

        <div class="sec">${esc(partLabel(3, 'Community Highlights & Finishing Standards'))}</div>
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
        <span class="foot-left">Jar Realty · Authorized Brokerage Partner for ${esc(project.developer)}</span>
        <span class="foot-center">Powered by SOS</span>
        <span class="foot-right mono">${esc(docType)} · Delivery ${esc(unit.delivery)}</span>
      </div>
    </section>
    </body></html>`;

  openHtmlInSameWindow(`${docType} — ${project.name} (${unit.unitNo})`, html);
}

export function openJarResaleDossier(params: {
  project: JarProject;
  unitNo: string;
  building: string;
  unitType: string;
  buaSqm: number;
  askingEGP: number;
  paidEGP: number;
  belowMarketPct: number;
  delivery: string;
  currency: CurrencyCode;
}) {
  const {
    project,
    unitNo,
    building,
    unitType,
    buaSqm,
    askingEGP,
    paidEGP,
    belowMarketPct,
    delivery,
    currency,
  } = params;

  const remainingDevEGP = Math.max(0, askingEGP - paidEGP);
  const estPrimaryPriceEGP = Math.round(askingEGP / (1 - belowMarketPct / 100));
  const instantSavingsEGP = Math.max(0, estPrimaryPriceEGP - askingEGP);
  const buyerBrokerageEGP = Math.round(askingEGP * 0.025);
  const transferFeeEGP = Math.round(askingEGP * 0.02);
  const totalCashOnTransferEGP = paidEGP + buyerBrokerageEGP + transferFeeEGP;
  const refNo = `JAR-RSL-${unitNo.replace(/[^A-Z0-9-]/gi, '')}-${new Date().getFullYear()}`;

  const html = `<!doctype html><html><head><meta charset="utf-8" /><title>Resale Dossier — ${esc(unitNo)}</title>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
    <style>${baseCss()}</style></head><body>
    <section class="sheet">
      <div>
        ${coBrandedHeader(project, 'Secondary Market Resale Dossier', refNo)}

        <div style="background:#FAF3EB;border:1.5px solid #C17D47;border-radius:10px;padding:12px 14px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:8.5px;text-transform:uppercase;letter-spacing:0.14em;color:#8F5B30;font-weight:700;">Secondary Market Resale · -${belowMarketPct}% Below Primary</div>
            <div class="mono" style="font-size:20px;font-weight:700;color:#1B2A38;margin-top:2px;">${esc(formatMoney(askingEGP, currency))}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:8.5px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b;font-weight:700;">Est. Instant Equity Savings</div>
            <div class="mono" style="font-size:14px;font-weight:700;color:#0E7C66;margin-top:2px;">+${esc(formatMoney(instantSavingsEGP, currency))}</div>
          </div>
        </div>

        <div class="sec">1. Resale Unit Particulars</div>
        <div class="grid-4">
          <div class="field"><div class="lbl">Community</div><div class="val">${esc(project.name)}</div></div>
          <div class="field"><div class="lbl">Developer</div><div class="val">${esc(project.developer)}</div></div>
          <div class="field"><div class="lbl">Resale Unit</div><div class="val mono">${esc(unitNo)}</div></div>
          <div class="field"><div class="lbl">Building / Cluster</div><div class="val">${esc(building)}</div></div>
          <div class="field"><div class="lbl">Unit Type</div><div class="val">${esc(unitType)}</div></div>
          <div class="field"><div class="lbl">Built-Up Area</div><div class="val mono">${buaSqm} m²</div></div>
          <div class="field"><div class="lbl">Delivery Status</div><div class="val">${esc(delivery)}</div></div>
          <div class="field"><div class="lbl">Est. Primary Price</div><div class="val mono">${esc(formatMoney(estPrimaryPriceEGP, currency))}</div></div>
        </div>

        <div class="sec">2. Secondary Resale Financial Breakdown (Cash-to-Seller + Assumed Balance)</div>
        <table>
          <thead><tr><th>Component</th><th>Payable To</th><th>Timing</th><th class="r">Amount (${esc(currency)})</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>1. Seller Equity / Cash Over-Price</strong></td>
              <td>Current Unit Owner (Seller)</td>
              <td>On Developer Assignment / NOC</td>
              <td class="r mono"><strong>${esc(formatMoney(paidEGP, currency))}</strong></td>
            </tr>
            <tr>
              <td><strong>2. Remaining Developer Installments</strong></td>
              <td>${esc(project.developer)} (Assumed)</td>
              <td>Per Original Contract Schedule</td>
              <td class="r mono"><strong>${esc(formatMoney(remainingDevEGP, currency))}</strong></td>
            </tr>
            <tr>
              <td><strong>3. Developer Assignment / Transfer Fee (Est. 2%)</strong></td>
              <td>${esc(project.developer)}</td>
              <td>At Transfer / NOC Issuance</td>
              <td class="r mono">${esc(formatMoney(transferFeeEGP, currency))}</td>
            </tr>
            <tr>
              <td><strong>4. Secondary Brokerage Advisory Fee (2.5%)</strong></td>
              <td>JAR REALTY</td>
              <td>On Contract Assignment</td>
              <td class="r mono">${esc(formatMoney(buyerBrokerageEGP, currency))}</td>
            </tr>
            <tr style="background:#FAF7F2;">
              <td colspan="3"><strong>TOTAL CASH REQUIRED AT TRANSFER (Seller Cash + Transfer &amp; Advisory Fees)</strong></td>
              <td class="r mono" style="color:#8F5B30;"><strong>${esc(formatMoney(totalCashOnTransferEGP, currency))}</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="sec">3. Resale Due Diligence &amp; Transfer Protocol</div>
        <div class="grid-2">
          <div class="field">
            <div class="lbl">Verification Checklist</div>
            <ul style="margin-top:4px;padding-left:14px;font-size:9.2px;color:#334155;">
              <li style="margin-bottom:3px;">Original Developer SPA &amp; Payment Statement Verified</li>
              <li style="margin-bottom:3px;">Zero Arrears / Financial Clearance Confirmation</li>
              <li style="margin-bottom:3px;">Formal Transfer &amp; Assignment executed at ${esc(project.developer)} HQ</li>
            </ul>
          </div>
          <div class="field">
            <div class="lbl">Advisory Note</div>
            <div style="margin-top:4px;font-size:9.2px;color:#334155;">
              This is a <strong>Secondary Market (Resale)</strong> transaction facilitated by <strong>JAR REALTY</strong>. All remaining installments after transfer are paid directly to <strong>${esc(project.developer)}</strong> under the original contract terms.
            </div>
          </div>
        </div>
      </div>

      <div class="foot">
        <span class="foot-left">Jar Realty · Authorized Brokerage Partner for ${esc(project.developer)}</span>
        <span class="foot-center">Powered by SOS</span>
        <span class="foot-right mono">RESALE DOSSIER · ${esc(unitNo)}</span>
      </div>
    </section>
    </body></html>`;

  openHtmlInSameWindow(`Resale Dossier — ${project.name} (${unitNo})`, html);
}

export function openJarSpecsSheet(project: JarProject, variant: 'apartments' | 'villas' = 'apartments') {
  const refNo = `JAR-SPEC-${project.id.slice(0, 6).toUpperCase()}-${new Date().getFullYear()}`;
  const isVeranda = project.id === 'veranda-sahl-hasheesh';
  let sectionsHtml = '';

  if (isVeranda) {
    const spec = VERANDA_FULL_SPECS[variant];
    const highlightsHtml = `
      <div class="grid-4" style="margin-bottom:10px;">
        ${spec.highlights
          .map(
            (h) => `
          <div class="field">
            <div class="lbl" style="color:#C17D47;">${esc(h.kicker)}</div>
            <div class="val">${esc(h.title)}</div>
            <div style="font-size:8.2px;color:#64748b;margin-top:1px;">${esc(h.subtitle)}</div>
          </div>`
          )
          .join('')}
      </div>`;

    const secHtml = spec.sections
      .map(
        (sec) => `
        <div class="sec" style="display:flex;justify-content:space-between;align-items:center;">
          <span>${sec.number}. ${esc(sec.titleEn)}</span>
          <span dir="rtl" style="font-weight:700;letter-spacing:0;">${esc(sec.titleAr)}</span>
        </div>
        <table>
          <tbody>
            ${sec.items
              .map(
                (item) => `
              <tr>
                <td style="width:52%;vertical-align:top;">• ${esc(item.en)}</td>
                <td dir="rtl" style="width:48%;text-align:right;vertical-align:top;color:#334155;">${esc(item.ar)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>`
      )
      .join('');

    sectionsHtml = `
      <div class="field" style="background:#FAF7F2;border-color:#DFD1BE;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <div class="lbl" style="color:#C17D47;">${esc(spec.badgeTop)} · ${esc(spec.badgeSub)}</div>
          <div class="val" style="font-size:12px;">${esc(spec.title)}</div>
          <div style="font-size:8.5px;color:#64748b;margin-top:2px;">${esc(spec.subtitleEn)}</div>
        </div>
        <div dir="rtl" style="text-align:right;">
          <div class="val" style="font-size:11.5px;">${esc(spec.titleAr)}</div>
          <div style="font-size:8.5px;color:#64748b;margin-top:2px;">${esc(spec.subtitleAr)}</div>
        </div>
      </div>
      ${highlightsHtml}
      ${secHtml}
      <div class="field" style="margin-top:10px;border-left:3px solid #C17D47;background:#FAF7F2;font-size:8.8px;color:#475569;">
        ${esc(spec.noteEn)}
      </div>`;
  } else {
    sectionsHtml = project.finishingSpecs
      .map(
        (s) =>
          `<div class="sec">${esc(s.category)}</div><div class="field" style="font-size:10px;">${esc(s.detail)}</div>`
      )
      .join('');
  }

  const html = `<!doctype html><html><head><meta charset="utf-8" /><title>Finishing Specifications — ${esc(project.name)}</title>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
    <style>${baseCss()}</style></head><body>
    <section class="sheet">
      <div>
        ${coBrandedHeader(project, 'Turnkey Finishing Specifications', refNo)}
        ${sectionsHtml}
      </div>
      <div class="foot">
        <span class="foot-left">Jar Realty · Authorized Brokerage Partner for ${esc(project.developer)}</span>
        <span class="foot-center">Powered by SOS</span>
        <span class="foot-right mono">${esc(project.name)}</span>
      </div>
    </section></body></html>`;

  openHtmlInSameWindow(`Finishing Specifications — ${project.name}`, html);
}
