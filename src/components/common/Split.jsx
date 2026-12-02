import React from 'react';

// Splits a heading into masked words so GSAP can lift them into view.
export default function Split({ text, as: Tag = 'h2', className = '' }) {
  return (
    <Tag className={className} data-split aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span className="w" key={i} aria-hidden="true"><span className="wi">{w}</span>{' '}</span>
      ))}
    </Tag>
  );
}
