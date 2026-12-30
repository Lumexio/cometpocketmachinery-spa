import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../i18n';
import Logo from './Logo';

/** A sticky top bar: the mark and name, the sections, and the language. */
export default function TopBar() {
  const { t, language, setLanguage } = useApp();
  return (
    <header className="topbar">
      <Link to="/" className="brand" aria-label={t('nav.home')}>
        <Logo small alt="" className="brand-mark" />
        <span className="brand-name">{t('brand.name')}</span>
      </Link>
      <nav className="topnav" aria-label={t('nav.products')}>
        <Link to="/#products">{t('nav.products')}</Link>
        <a href="https://lumexio.site" target="_blank" rel="noreferrer">{t('nav.founder')}</a>
      </nav>
      {/* ds-allow-native-select: five fixed options; the native control is the accessible choice */}
      <select className="lang" aria-label={t('nav.language')} value={language} onChange={event => setLanguage(event.target.value)}>
        {LANGUAGES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
      </select>
    </header>
  );
}
