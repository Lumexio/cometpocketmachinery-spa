import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, cleanup, within, fireEvent, act } from '@testing-library/react';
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

  it('scroll to the Products section when its link is followed from a legal page', () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    window.history.pushState({}, 'Test', '/terms');
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: 'Products' }));
    expect(window.location.pathname + window.location.hash).toBe('/#products');
    expect(scrollIntoView).toHaveBeenCalled();
    expect(scrollIntoView.mock.contexts.at(-1).id).toBe('products');
  });

  it('leave Back to the browser instead of jumping to the top', () => {
    window.history.pushState({}, 'Test', '/');
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: 'Products' }));
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    act(() => {
      window.history.replaceState(window.history.state, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }));
    });
    expect(window.location.hash).toBe('');
    expect(scrollTo).not.toHaveBeenCalled();
    scrollTo.mockRestore();
  });

  it('scroll to Products again when the link is clicked twice', () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    window.history.pushState({}, 'Test', '/');
    render(<App />);
    const link = screen.getByRole('link', { name: 'Products' });
    fireEvent.click(link);
    fireEvent.click(link);
    expect(scrollIntoView).toHaveBeenCalledTimes(2);
  });

  it('ignore a malformed fragment instead of crashing', () => {
    window.history.pushState({}, 'Test', '/terms#%E0%A4%A');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Terms of Use');
  });

  it('date each document on its own', () => {
    expect(legal.en.privacy.updated).toContain('December 30');
    expect(legal.en.terms.updated).toContain('December 29');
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
