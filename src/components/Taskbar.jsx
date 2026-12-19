import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Logo from './Logo';

const COFFEE = 'https://buy.stripe.com/aFa3cw4SR4iKerM8TgdnW00';

/** The site's navigation as a taskbar: a Start menu, quick buttons and a clock in the tray. */
export default function Taskbar() {
  const { t, language } = useApp();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const startRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  // The menu closes on Escape (focus back to Start), on a click elsewhere, and after a choice.
  useEffect(() => {
    if (!menuOpen) return undefined;
    menuRef.current?.querySelector('a')?.focus();
    const onKey = event => {
      if (event.key === 'Escape') { setMenuOpen(false); startRef.current?.focus(); }
    };
    const onPointer = event => {
      if (!menuRef.current?.contains(event.target) && !startRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onPointer); };
  }, [menuOpen]);
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <nav className="taskbar" aria-label={t('task.menu')}>
      <button
        ref={startRef}
        type="button"
        className="btn95 start"
        aria-expanded={menuOpen}
        aria-controls="start-menu"
        onClick={() => setMenuOpen(open => !open)}
      >
        <Logo className="start-logo" title="" />
        <span>{t('task.start')}</span>
      </button>

      {menuOpen && (
        <div className="start-menu" id="start-menu" ref={menuRef}>
          <div className="start-rail" aria-hidden="true"><span>{t('brand.name')}</span></div>
          <ul>
            <li><Link to="/#programs">{t('task.programs')}</Link></li>
            <li><Link to="/settings">{t('task.control')}</Link></li>
            <li><a href="https://lumexio.site" target="_blank" rel="noreferrer">{t('task.founder')}</a></li>
            <li><a href={COFFEE} target="_blank" rel="noreferrer">{t('about.coffee')}</a></li>
          </ul>
        </div>
      )}

      <div className="taskbar-quick">
        <Link to="/" className="btn95" aria-current={pathname === '/' ? 'page' : undefined}>{t('task.programs')}</Link>
        <Link to="/settings" className="btn95" aria-current={pathname === '/settings' ? 'page' : undefined}>{t('task.control')}</Link>
      </div>

      <div className="tray">
        <time dateTime={now.toISOString()}>{now.toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' })}</time>
      </div>
    </nav>
  );
}
