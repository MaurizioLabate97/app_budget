// Tasto Indietro di Android: prima chiude ciò che è aperto sopra la pagina
// (dialog, pannello, menu), poi torna alla pagina precedente, e sulla Home
// manda l'app in background come fanno le app native.
export function decideBackAction({ hasOpenLayer, pathname, canGoBack }) {
  if (hasOpenLayer) return 'close-layer';
  if (pathname === '/') return 'exit';
  return canGoBack ? 'navigate-back' : 'go-home';
}

// Dialog, drawer (vaul), alert, popover e select di Radix aperti.
const OPEN_LAYER_SELECTOR = [
  '[role="dialog"][data-state="open"]',
  '[role="alertdialog"][data-state="open"]',
  '[role="listbox"]',
  '[data-radix-popper-content-wrapper]',
].join(',');

export function hasOpenLayer(doc = document) {
  return doc.querySelector(OPEN_LAYER_SELECTOR) !== null;
}

// I componenti Radix si chiudono con Esc: simulo il tasto.
export function closeTopLayer(doc = document) {
  const target = doc.activeElement || doc.body;
  target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true, cancelable: true }));
}
