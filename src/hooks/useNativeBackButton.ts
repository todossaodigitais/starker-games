import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { App as NativeApp } from '@capacitor/app';
import { useApp } from '@/services/appContext';

const EXIT_WINDOW_MS = 2500;

/**
 * Comportamento do botão voltar no Android:
 * - Volta pelas telas do app até a tela inicial.
 * - Na tela inicial, a primeira pressão avisa; a segunda sai do app.
 * - Nunca retorna para a tela de login (o splash não é uma rota).
 */
export function useNativeBackButton() {
  const navigate = useNavigate();
  const location = useLocation();
  const { notify } = useApp();
  const locationRef = useRef(location);
  locationRef.current = location;

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let lastBackAt = 0;
    let listener: { remove: () => void } | undefined;
    let disposed = false;

    NativeApp.addListener('backButton', ({ canGoBack }) => {
      const current = locationRef.current;

      if (current.pathname !== '/') {
        if (canGoBack) {
          navigate(-1);
        } else {
          navigate('/', { replace: true });
        }
        return;
      }

      const now = Date.now();
      if (now - lastBackAt <= EXIT_WINDOW_MS) {
        NativeApp.exitApp();
        return;
      }

      lastBackAt = now;
      notify(
        'Pressione voltar novamente para sair',
        'Você já está na tela inicial do STARKER GAMES.',
        'warning'
      );
    }).then((handle) => {
      if (disposed) {
        handle.remove();
      } else {
        listener = handle;
      }
    });

    return () => {
      disposed = true;
      listener?.remove();
    };
  }, [navigate, notify]);
}
