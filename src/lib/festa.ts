/** Formas coloridas que saltam da tela numa conquista. Não aparece para quem pede menos movimento. */
export function festa(origem?: Element | null) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = origem?.getBoundingClientRect();
  const x0 = r ? r.left + r.width / 2 : innerWidth / 2;
  const y0 = r ? Math.min(innerHeight - 40, Math.max(80, r.top + r.height / 2)) : innerHeight / 2;
  const cores = ['#ff8466', '#7da2ff', '#ffd043', '#56d9a3', '#ff9ed0'];
  const caixa = document.createElement('div');
  caixa.setAttribute('aria-hidden', 'true');
  caixa.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:90';
  document.body.append(caixa);
  for (let i = 0; i < 42; i++) {
    const p = document.createElement('i');
    const t = 10 + Math.random() * 16;
    const pilula = i % 3 === 0;
    p.style.cssText = `position:absolute;left:${x0}px;top:${y0}px;width:${pilula ? t * 2 : t}px;height:${t}px;border-radius:${i % 3 === 1 ? '4px 99px 99px 99px' : '99px'};background:${cores[i % 5]}`;
    caixa.append(p);
    const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.6;
    const f = 160 + Math.random() * 300;
    const dx = Math.cos(ang) * f;
    const dy = Math.sin(ang) * f;
    const giro = Math.random() * 540 - 270;
    p.animate(
      [
        { transform: 'translate(-50%,-50%) scale(0)', opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) rotate(${giro / 2}deg) scale(1)`, opacity: 1, offset: 0.35, easing: 'cubic-bezier(.4,0,.9,.6)' },
        { transform: `translate(${dx * 1.3}px,${dy + 620}px) rotate(${giro}deg) scale(.8)`, opacity: 0 },
      ],
      { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' },
    );
  }
  setTimeout(() => caixa.remove(), 2400);
}
