import React from 'react';

/**
 * One image with a short label underneath. `voynich` draws the blue frame
 * that marks pictures taken from the Voynich Manuscript itself.
 */
export const FigureImage = ({ src, alt, label, voynich = false }) => (
  <div className="vx-fig-item">
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={voynich ? 'vy' : undefined}
    />
    {label && <p className="vx-subcap">{label}</p>}
  </div>
);

/** A numbered figure: a row of images plus one caption. */
export const Figure = ({ number, caption, children }) => (
  <figure className="vx-fig" id={`figure-${number}`}>
    <div className="vx-fig-row">{children}</div>
    <figcaption className="vx-cap">
      <strong>Figure {number}.</strong> {caption}
    </figcaption>
  </figure>
);

/** A single large image, e.g. a whole page or a screenshot. */
export const SingleFigure = ({ number, src, alt, caption, tall = false }) => (
  <figure className="vx-fig" id={`figure-${number}`}>
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`single${tall ? ' tall' : ''}`}
    />
    <figcaption className="vx-cap">
      <strong>Figure {number}.</strong> {caption}
    </figcaption>
  </figure>
);
