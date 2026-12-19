import React from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useApp, WALLPAPERS } from '../context/AppContext';
import { LANGUAGES } from '../i18n';
import Window from '../components/Window';

/** Language and wallpaper, saved on this device. */
export default function Settings() {
  const { t, language, setLanguage, wallpaper, setWallpaper } = useApp();
  return (
    <main className="desktop desktop-narrow">
      <Window id="control-panel" title={t('cp.title')} icon={<SlidersHorizontal size={16} strokeWidth={2.25} />}>
        <fieldset className="group95">
          <legend>{t('cp.language')}</legend>
          <div className="choices">
            {LANGUAGES.map(([code, name]) => (
              <label key={code} className="choice" lang={code}>
                <input type="radio" name="language" value={code} checked={language === code} onChange={() => setLanguage(code)} />
                {name}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="group95">
          <legend>{t('cp.wallpaper')}</legend>
          <div className="choices choices-wallpaper">
            {WALLPAPERS.map(name => (
              <label key={name} className="choice">
                <input type="radio" name="wallpaper" value={name} checked={wallpaper === name} onChange={() => setWallpaper(name)} />
                <span className={`swatch swatch-${name}`} aria-hidden="true" />
                {t(`wp.${name}`)}
              </label>
            ))}
          </div>
        </fieldset>

        <p className="cp-foot">
          <span role="status">{t('cp.saved')}</span>
          <Link to="/" className="btn95">{t('cp.back')}</Link>
        </p>
      </Window>
    </main>
  );
}
