import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup, within } from '@testing-library/react';
import App from './App';
import { legal } from './legal';
import { LANGUAGES } from './i18n';

const shape = doc => ({ privacy: doc.privacy.sections.length, terms: doc.terms.sections.length });

describe('legal pages', () => {
  beforeEach(() => localStorage.setItem('cpm-lang', 'en'));
  afterEach(() => cleanup());

  it('exist in every site language with the same sections', () => {
    for (const [code] of LANGUAGES) {
      expect(legal[code], code).toBeDefined();
      expect(shape(legal[code]), code).toEqual(shape(legal.en));
    }
  });

  it('are linked from the footer', () => {
    window.history.pushState({}, 'Test', '/');
    render(<App />);
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: 'Privacy Policy' }).getAttribute('href')).toBe('/privacy');
    expect(within(footer).getByRole('link', { name: 'Terms of Use' }).getAttribute('href')).toBe('/terms');
  });

  it('name every outside service the site loads', () => {
    for (const [code] of LANGUAGES) expect(legal[code].privacy.sections.map(s => s.p).join(' '), code).toContain('Google Fonts');
  });

  it('send the Products link back to the home page section', () => {
    window.history.pushState({}, 'Test', '/privacy');
    render(<App />);
    expect(screen.getByRole('link', { name: 'Products' }).getAttribute('href')).toBe('/#products');
  });

  it('show the privacy policy with the contact address, in the chosen language', () => {
    window.history.pushState({}, 'Test', '/privacy');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Privacy Policy');
    expect(document.body.textContent).toContain('lumexio.dev@gmail.com');
    expect(document.body.textContent).not.toContain('{email}');
    cleanup();
    localStorage.setItem('cpm-lang', 'es');
    window.history.pushState({}, 'Test', '/terms');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Términos de uso');
  });
});
