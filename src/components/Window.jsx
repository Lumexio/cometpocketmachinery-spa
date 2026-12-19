import React from 'react';

/**
 * A panel with a Windows-style title strip: a monospace label, the logo's parallel stripes, and an optional
 * die-cut sticker slapped on the corner. `tone` colours the strip (blue by default).
 */
export default function Window({ id, title, meta, sticker, tone, children, className = '' }) {
  return (
    <section className={`win ${className}`.trim()} id={id} aria-labelledby={`${id}-title`} style={tone ? { '--tone': tone } : undefined}>
      <div className="win-titlebar">
        <h2 className="win-title" id={`${id}-title`}>{title}</h2>
        {meta && <span className="win-meta">{meta}</span>}
      </div>
      {sticker && <span className="sticker" aria-hidden="true">{sticker}</span>}
      <div className="win-body">{children}</div>
    </section>
  );
}
