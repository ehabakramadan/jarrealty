const MODAL_ID = 'jar-same-window-doc-modal';

function escHtml(s: string): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function openHtmlInSameWindow(title: string, html: string) {
  document.getElementById(MODAL_ID)?.remove();

  const overlay = document.createElement('div');
  overlay.id = MODAL_ID;
  overlay.setAttribute('role', 'dialog');
  overlay.style.cssText =
    'position:fixed;inset:0;z-index:99999;background:rgba(18,28,39,0.75);backdrop-filter:blur(6px);display:flex;flex-direction:column;padding:14px;box-sizing:border-box;';

  const wrap = document.createElement('div');
  wrap.style.cssText =
    'flex:1;display:flex;flex-direction:column;max-width:1120px;width:100%;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 25px 60px rgba(0,0,0,0.4);border:1px solid rgba(193,125,71,0.35);';

  const header = document.createElement('div');
  header.style.cssText =
    'background:#1B2A38;color:#fff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:2px solid #C17D47;flex-shrink:0;';

  header.innerHTML = `
    <div style="min-width:0;">
      <div style="font-size:10px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#E0A472;">JAR REALTY · Co-Branded Document Viewer</div>
      <div style="font-size:14px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(title)}</div>
    </div>
  `;

  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex;align-items:center;gap:8px;flex-shrink:0;';

  const iframe = document.createElement('iframe');
  iframe.style.cssText = 'flex:1;width:100%;height:100%;border:0;background:#f3efe7;';
  iframe.title = title;

  const printBtn = document.createElement('button');
  printBtn.type = 'button';
  printBtn.textContent = 'Print / Save PDF';
  printBtn.style.cssText =
    'background:#C17D47;color:#fff;border:0;padding:8px 15px;border-radius:10px;font-size:12px;font-weight:700;cursor:pointer;';
  // Opens the browser's native print dialog (Print or "Save as PDF" destination) for the document.
  printBtn.onclick = () => {
    const win = iframe.contentWindow;
    if (!win) return;
    const runPrint = () => {
      try {
        win.focus();
        win.print();
      } catch {
        // Fallback: print the whole page with only the document visible.
        window.print();
      }
    };
    // Make sure fonts/images inside the document finished loading before the dialog opens.
    const fonts = (win.document as Document & { fonts?: { ready: Promise<unknown> } }).fonts;
    if (fonts?.ready) {
      fonts.ready.then(runPrint, runPrint);
    } else {
      runPrint();
    }
  };

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.textContent = 'Close ✕';
  closeBtn.style.cssText =
    'background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.22);padding:7px 13px;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;';

  const close = () => {
    window.removeEventListener('keydown', onKey);
    overlay.remove();
    document.body.style.overflow = '';
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
  };
  closeBtn.onclick = close;
  overlay.onclick = (e) => {
    if (e.target === overlay) close();
  };
  window.addEventListener('keydown', onKey);

  actions.appendChild(printBtn);
  actions.appendChild(closeBtn);
  header.appendChild(actions);
  wrap.appendChild(header);
  wrap.appendChild(iframe);
  overlay.appendChild(wrap);
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  iframe.srcdoc = html;
}
