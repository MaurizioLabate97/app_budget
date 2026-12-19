import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { closeTopLayer, decideBackAction, hasOpenLayer } from '@/lib/backButton';

// Gestisce il tasto (o gesto) Indietro su Android. Senza, Capacitor chiude l'app
// anche con un pannello aperto o da una pagina interna.
export default function AndroidBackButton() {
  const navigate = useNavigate();
  const location = useLocation();
  const pathnameRef = useRef(location.pathname);
  pathnameRef.current = location.pathname;

  useEffect(() => {
    if (Capacitor.getPlatform() !== 'android') return undefined;
    let handle;
    let cancelled = false;
    import('@capacitor/app').then(({ App }) =>
      App.addListener('backButton', ({ canGoBack }) => {
        const action = decideBackAction({ hasOpenLayer: hasOpenLayer(), pathname: pathnameRef.current, canGoBack });
        if (action === 'close-layer') closeTopLayer();
        else if (action === 'navigate-back') navigate(-1);
        else if (action === 'go-home') navigate('/', { replace: true });
        else App.minimizeApp();
      }),
    ).then((h) => {
      if (cancelled) h.remove();
      else handle = h;
    });
    return () => {
      cancelled = true;
      handle?.remove();
    };
  }, [navigate]);

  return null;
}
