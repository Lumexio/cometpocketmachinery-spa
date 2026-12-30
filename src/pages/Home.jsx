import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { legal } from '../legal';
import Logo from '../components/Logo';
import Window from '../components/Window';

// Each product keeps its own colour (--product-<id> in index.css), used on its title strip and sticker.
const PRODUCTS = [
  { id: 'stockmachine', name: 'StockMachine', domain: 'stockmachine.online', sticker: 'stock' },
  { id: 'merchantgo', name: 'MerchantGo', domain: 'merchantgo.store', sticker: 'pos' },
  { id: 'quiromedic', name: 'QuiroMedic', domain: 'quiromedic.site', sticker: 'clinic' },
  { id: 'lumexio', name: 'Lumexio', domain: 'lumexio.site', sticker: 'dev' },
];
const COFFEE = 'https://buy.stripe.com/aFa3cw4SR4iKerM8TgdnW00';

export default function Home() {
  const { t, language } = useApp();
  const terms = legal[language] || legal.en;
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-copy">
          <h1 className="display">{t('hero.title')}</h1>
          <p className="lede">{t('hero.body')}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#products">{t('hero.cta')}</a>
            <a className="btn" href="mailto:lumexio.dev@gmail.com">{t('hero.contact')}</a>
          </div>
          <p className="fine">{t('hero.made')}</p>
        </div>
        <Window id="logo" title={t('logo.window')} className="logo-window">
          <Logo className="hero-logo" />
        </Window>
      </section>

      <section id="products" aria-labelledby="products-title">
        <h2 className="section-title" id="products-title">{t('products.title')}</h2>
        <div className="products">
          {PRODUCTS.map(({ id, name, domain, sticker }) => (
            <Window key={id} id={id} title={name} meta={domain} sticker={sticker} tone={`var(--product-${id})`} className="win-product">
              <p>{t(`proj.${id}.desc`)}</p>
              <ul className="tags" aria-label={t(`proj.${id}.platforms`)}>
                <li className="tag tag-live">{t('status.live')}</li>
                {t(`proj.${id}.platforms`).split(/[,、]\s*/).map(platform => <li key={platform} className="tag">{platform}</li>)}
              </ul>
              <a className="btn btn-block" href={`https://${domain}`} target="_blank" rel="noreferrer">{t('proj.open', { domain })}</a>
            </Window>
          ))}
        </div>
      </section>

      <footer className="about">
        <h2 className="section-title">{t('about.title')}</h2>
        <p>{t('about.body')}</p>
        <p className="about-links">
          <a href="mailto:lumexio.dev@gmail.com">{t('about.contact')}</a>
          <a href={COFFEE} target="_blank" rel="noreferrer">{t('about.coffee')}</a>
          <Link to="/privacy">{terms.privacyLink}</Link>
          <Link to="/terms">{terms.termsLink}</Link>
        </p>
        <p className="fine">{t('about.copy')}</p>
      </footer>
    </main>
  );
}
