import { describe, it, expect } from 'vitest';
import { decideBackAction } from './backButton';

describe('decideBackAction', () => {
  it('chiude prima un dialog o un pannello aperto', () => {
    expect(decideBackAction({ hasOpenLayer: true, pathname: '/transactions', canGoBack: true })).toBe('close-layer');
    expect(decideBackAction({ hasOpenLayer: true, pathname: '/', canGoBack: false })).toBe('close-layer');
  });

  it('torna indietro se non è sulla Home e c’è una pagina precedente', () => {
    expect(decideBackAction({ hasOpenLayer: false, pathname: '/stats', canGoBack: true })).toBe('navigate-back');
  });

  it('va alla Home se non c’è una pagina precedente', () => {
    expect(decideBackAction({ hasOpenLayer: false, pathname: '/budgets', canGoBack: false })).toBe('go-home');
  });

  it('esce dall’app sulla Home', () => {
    expect(decideBackAction({ hasOpenLayer: false, pathname: '/', canGoBack: true })).toBe('exit');
    expect(decideBackAction({ hasOpenLayer: false, pathname: '/', canGoBack: false })).toBe('exit');
  });
});
