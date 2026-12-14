import React from 'react';
import SectionHeading from '../SectionHeading';

const Script = () => (
  <section>
    <SectionHeading id="script" />

    <h3>Step 4. How does the script behave?</h3>
    <p>
      Whatever the text says, it follows rules, and the rules can be measured. So far 17 have been
      measured. Two examples show what a rule looks like.
    </p>
    <ul>
      <li>
        <strong>Word endings.</strong> Words ending in the character transcribed as <em>m</em> come
        at the end of a line 4 to 5 times more often than chance would give.
      </li>
      <li>
        <strong>Word spaces.</strong> The characters on either side of a gap predict where the word
        spaces fall with 95% accuracy.
      </li>
    </ul>
    <p>
      Rules like these do not give meaning. They give limits: any proposed reading must produce text
      that behaves in these ways, or it does not describe this text.
    </p>

    <h3>Step 5. What is the text not?</h3>
    <p>
      Closing wrong ideas is as useful as finding right ones, because the field has been crowded with
      confident claims. Here, 36 proposed ciphers, languages and published “solutions” have been
      tested and closed.
    </p>
    <p>Each idea went through the same four stages.</p>
    <ol>
      <li>
        <strong>Plant an answer.</strong> The method is first run on text where the answer is known
        because it was put there on purpose. If the method cannot find it, the method is discarded.
      </li>
      <li>
        <strong>Fix the rules.</strong> The scoring rules are written down before the method is
        applied to the real manuscript.
      </li>
      <li>
        <strong>Score the real text.</strong> Only then is the method run on the Voynich Manuscript.
      </li>
      <li>
        <strong>Record the result.</strong> When a test fails, the idea is closed and the reason is
        recorded, so that no one has to repeat the work.
      </li>
    </ol>
  </section>
);

export default Script;
