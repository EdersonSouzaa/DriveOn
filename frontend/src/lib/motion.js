import { useEffect, useState } from 'react';

// Animações: ligadas por padrão; o botão no rodapé da página inicial desliga em todo o site.
const KEY = 'driveon_animacoes';
const root = document.documentElement;

export function startMotion() {
  root.dataset.motion = localStorage.getItem(KEY) || 'on';
}

export const motionOn = () => root.dataset.motion === 'on';

export function useMotionToggle() {
  const [on, setOn] = useState(motionOn);

  function toggle() {
    localStorage.setItem(KEY, on ? 'off' : 'on');
    startMotion();
    setOn(!on);
  }

  return [on, toggle];
}

// Marca com `data-seen` cada [data-reveal] que entra na tela, inclusive os que chegam depois da API.
export function useReveal(ref) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.seen = '';
          observer.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -6% 0px' },
    );
    const watch = () =>
      ref.current.querySelectorAll('[data-reveal]:not([data-seen])').forEach((el) => observer.observe(el));

    watch();
    const mutations = new MutationObserver(watch);
    mutations.observe(ref.current, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [ref]);
}

// Barra inteligente: true ao rolar para baixo, false ao subir ou perto do topo.
export function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;

    function onScroll() {
      // Ignora o efeito elástico do celular no topo e no fim da página
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, end));

      if (y <= 80) setHidden(false);
      else if (Math.abs(y - last) < 8) return;
      else setHidden(y > last);
      last = y;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return hidden;
}
