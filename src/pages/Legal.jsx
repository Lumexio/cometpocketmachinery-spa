import React from 'react';
import { useApp } from '../context/AppContext';
import Window from '../components/Window';
import { legal, LEGAL_EMAIL } from '../legal';

/** Privacy policy or terms of use, in the chosen language. */
export default function Legal({ page }) {
  const { language } = useApp();
  const text = legal[language] || legal.en;
  const doc = text[page];
  return (
    <main className="page">
      <Window id={`legal-${page}`} title={doc.title}>
        <article className="legal">
          <h1 className="display">{doc.title}</h1>
          <p className="fine">{text.updated}</p>
          {doc.sections.map(section => (
            <section key={section.h}>
              <h2>{section.h}</h2>
              <p>{section.p.replace('{email}', LEGAL_EMAIL)}</p>
            </section>
          ))}
        </article>
      </Window>
    </main>
  );
}
