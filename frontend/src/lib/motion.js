import { useEffect, useState } from 'react';

// Animações: seguem o "reduzir movimento" do sistema até a pessoa escolher no rodapé.
const KEY = 'driveon_animacoes';
const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

function applyMotion() {
  const choice = localStorage.getItem(KEY);
  root.dataset.motion = choice || (reduced.matches ? 'off' : 'on');
}

export function startMotion() {
  applyMotion();
  reduced.addEventListener('change', applyMotion);
}

export const motionOn = () => root.dataset.motion === 'on';

export function useMotionToggle() {
  const [on, setOn] = useState(motionOn);

  function toggle() {
    localStorage.setItem(KEY, on ? 'off' : 'on');
    applyMotion();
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
