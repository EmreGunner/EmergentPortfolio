import React from 'react';
import SectionHeading from '../SectionHeading';
import { glossary, references, credits } from '../data/backMatter';

export const Limits = () => (
  <section>
    <SectionHeading id="limits" />

    <p>
      The findings above are narrower than they may first appear, and it is worth stating where they
      stop.
    </p>
    <ul>
      <li>
        <strong>The matches show where the artist looked, not what the words say.</strong> A picture
        copied from a German health book tells us about the artist’s sources. It does not tell us the
        meaning of the text beside it.
      </li>
      <li>
        <strong>The Florentine link is a lead.</strong> The survey of rays in Annunciation paintings
        points toward Italy, and no more than that.
      </li>
      <li>
        <strong>The date applies to the parchment.</strong> The matches in Step 3 agree with it, but
        they do not replace the need for independent evidence about the ink.
      </li>
      <li>
        <strong>No word has been read.</strong> Steps 6 and 7 are open. Until a word passes the test in
        Step 7, this work is a map of firm ground and not a translation.
      </li>
    </ul>
    <p>
      This is a research note. It has not been peer reviewed. Corrections are welcome and will be
      recorded on this page.
    </p>
  </section>
);

export const Contact = () => (
  <section>
    <SectionHeading id="contact" />
    <div className="vx-contact">
      <p>
        Questions, corrections, and enquiries from libraries and archives are welcome.
      </p>
      <p>
        Email: <a href="mailto:contact@gunneremre.com">contact@gunneremre.com</a>
      </p>
    </div>
  </section>
);

export const BackMatter = () => (
  <section>
    <SectionHeading id="references" />

    <h3>Terms</h3>
    <dl className="vx-dl">
      {glossary.map((item) => (
        <React.Fragment key={item.id}>
          <dt>{item.term}</dt>
          <dd>{item.meaning}</dd>
        </React.Fragment>
      ))}
    </dl>

    <h3>References and further reading</h3>
    <ol className="vx-refs">
      {references.map((ref) => (
        <li key={ref.id}>
          {ref.text}
          {ref.href && (
            <>
              {' '}
              <a href={ref.href} target="_blank" rel="noopener noreferrer">{ref.label}</a>.
            </>
          )}
        </li>
      ))}
    </ol>

    <h3>Image credits</h3>
    <ul className="vx-refs">
      {credits.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  </section>
);
