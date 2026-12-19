import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent, within } from '@testing-library/react';
import App from './App';

describe('Comet Pocket Machinery site', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('cpm-lang', 'en');
    window.history.pushState({}, 'Test', '/');
  });
  afterEach(() => cleanup());

  it('shows the studio, its logo and one panel per product with a link to its site', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/software for shops, kitchens and clinics/);
    expect(screen.getByRole('img', { name: 'Comet Pocket Machinery' }).getAttribute('src')).toBe('/cpm-logo.webp');
    for (const [name, domain] of [['StockMachine', 'stockmachine.online'], ['MerchantGo', 'merchantgo.store'], ['QuiroMedic', 'quiromedic.site'], ['Lumexio', 'lumexio.site']]) {
      const panel = screen.getByRole('region', { name });
      expect(within(panel).getByRole('link', { name: `Open ${domain}` }).getAttribute('href')).toBe(`https://${domain}`);
    }
    const merchantgo = screen.getByRole('region', { name: 'MerchantGo' });
    expect(within(merchantgo).getAllByRole('listitem').map(item => item.textContent)).toEqual(['Live', 'Web', 'Windows', 'Linux', 'Android']);
  });

  it('switches language from the top bar and remembers it', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Language'), { target: { value: 'es' } });
    expect(document.documentElement.lang).toBe('es');
    expect(localStorage.getItem('cpm-lang')).toBe('es');
    expect(screen.getByRole('heading', { name: 'Productos' })).toBeDefined();
  });

  it('sends old settings links to the home page', () => {
    window.history.pushState({}, 'Test', '/settings');
    render(<App />);
    expect(window.location.pathname).toBe('/');
  });
});
