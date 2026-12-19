import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Boxes, ReceiptText, Stethoscope, CodeXml } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Logo from '../components/Logo';
import Window from '../components/Window';

// Each product keeps its own colour (--product-<id> in index.css), used only on its icon and sticker.
const PROGRAMS = [
  { id: 'stockmachine', name: 'StockMachine', domain: 'stockmachine.online', sticker: 'stock', Icon: Boxes },
  { id: 'merchantgo', name: 'MerchantGo', domain: 'merchantgo.store', sticker: 'pos', Icon: ReceiptText },
  { id: 'quiromedic', name: 'QuiroMedic', domain: 'quiromedic.site', sticker: 'clinic', Icon: Stethoscope },
  { id: 'lumexio', name: 'Lumexio', domain: 'lumexio.site', sticker: 'dev', Icon: CodeXml },
];
const COFFEE = 'https://buy.stripe.com/aFa3cw4SR4iKerM8TgdnW00';

export default function Home() {
  const { t } = useApp();
  const { hash } = useLocation();
  const [open, setOpen] = useState(() => new Set(PROGRAMS.map(program => program.id)));
  const toggle = id => setOpen(current => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  // A desktop icon opens its program's window and brings it into view.
  const launch = id => {
    setOpen(current => new Set(current).add(id));
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      target?.querySelector('a, button')?.focus({ preventScroll: true });
    });
  };

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <main className="desktop">
      <header className="hero">
        <Logo animate className="hero-logo" />
        <h1 className="hero-name">{t('brand.name')}</h1>
        <p className="hero-line">{t('hero.line')}</p>
        <p className="hero-made">{t('hero.made')}</p>
      </header>

      <nav className="icons" id="programs" aria-label={t('desk.label')}>
        {PROGRAMS.map(({ id, name, Icon }) => (
          <button key={id} type="button" className="desk-icon" onClick={() => launch(id)} style={{ '--tint': `var(--product-${id})` }}>
            <Icon aria-hidden="true" size={40} strokeWidth={1.75} />
            <span>{name}</span>
          </button>
        ))}
      </nav>

      <div className="windows">
        {PROGRAMS.map(({ id, name, domain, sticker, Icon }) => (
          <Window
            key={id}
            id={id}
            title={name}
            icon={<Icon size={16} strokeWidth={2.25} />}
            sticker={sticker}
            stickerColor={`var(--product-${id})`}
            open={open.has(id)}
            onToggle={() => toggle(id)}
            status={[t('status.live'), t(`proj.${id}.platforms`)]}
          >
            <p>{t(`proj.${id}.desc`)}</p>
            <a className="btn95 btn-go" href={`https://${domain}`} target="_blank" rel="noreferrer">{t('proj.open', { domain })}</a>
          </Window>
        ))}

        <Window id="about" title={t('about.title')} className="win-about">
          <p>{t('about.body')}</p>
          <p className="about-links">
            <a href="mailto:lumexio.dev@gmail.com">{t('about.contact')}</a>
            <a href={COFFEE} target="_blank" rel="noreferrer">{t('about.coffee')}</a>
          </p>
          <p className="about-copy">{t('about.copy')}</p>
        </Window>
      </div>
    </main>
  );
}
