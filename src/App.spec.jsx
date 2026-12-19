import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent, within } from '@testing-library/react';
import App from './App';

describe('Comet Pocket Machinery desktop', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('cpm-lang', 'en');
    window.history.pushState({}, 'Test', '/');
  });
  afterEach(() => cleanup());

  it('shows the studio and one program window per product, each with a link to its site', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Comet Pocket Machinery' })).toBeDefined();
    for (const [name, domain] of [['StockMachine', 'stockmachine.online'], ['MerchantGo', 'merchantgo.store'], ['QuiroMedic', 'quiromedic.site'], ['Lumexio', 'lumexio.site']]) {
      const win = screen.getByRole('region', { name });
      expect(within(win).getByRole('link', { name: `Open ${domain}` }).getAttribute('href')).toBe(`https://${domain}`);
    }
    expect(screen.getByText(/Point of sale for coffee shops/)).toBeDefined();
  });

  it('collapses a window and opens it again from its desktop icon', () => {
    render(<App />);
    const win = screen.getByRole('region', { name: 'MerchantGo' });
    fireEvent.click(within(win).getByRole('button', { name: 'Collapse window' }));
    expect(within(win).getByRole('button', { name: 'Expand window' }).getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(within(screen.getByRole('navigation', { name: 'Programs' })).getByRole('button', { name: 'MerchantGo' }));
    expect(within(win).getByRole('button', { name: 'Collapse window' }).getAttribute('aria-expanded')).toBe('true');
  });

  it('opens the Start menu and closes it with Escape', () => {
    render(<App />);
    const start = screen.getByRole('button', { name: 'Start' });
    fireEvent.click(start);
    expect(start.getAttribute('aria-expanded')).toBe('true');
    expect(within(document.getElementById('start-menu')).getByRole('link', { name: 'Control Panel' }).getAttribute('href')).toBe('/settings');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(start.getAttribute('aria-expanded')).toBe('false');
  });

  it('changes wallpaper and language in the Control Panel and keeps them', () => {
    window.history.pushState({}, 'Test', '/settings');
    render(<App />);
    fireEvent.click(screen.getByLabelText('Classic teal'));
    expect(document.documentElement.dataset.wallpaper).toBe('teal');
    expect(localStorage.getItem('cpm-wallpaper')).toBe('teal');
    fireEvent.click(screen.getByLabelText('Español'));
    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByRole('heading', { name: 'Panel de control' })).toBeDefined();
  });
});
