import React from 'react';
import SectionHeading from '../SectionHeading';
import ScriptDashboard from '../exhibits/ScriptDashboard';
import LawsExplorer from '../exhibits/LawsExplorer';
import TestsDashboard from '../exhibits/TestsDashboard';
import ClosedIdeas from '../exhibits/ClosedIdeas';

const Script = () => (
  <section>
    <SectionHeading id="script" />

    <h3>Step 4. How does the script behave?</h3>
    <p>
      Whatever the text says, it follows rules, and the rules can be measured. Before reading a
      script, you measure how it behaves. So far 17 rules have been measured, each on two
      independent transcriptions of the whole book. A rule counts only when it holds in both.
      Chart 3 shows six of the measurements.
    </p>

    <ScriptDashboard />

    <p>
      Rules like these do not give meaning. They give limits: any proposed reading must produce text
      that behaves in these ways, or it does not describe this text. Chart 4 lists all 17 rules,
      with the test, the result and the control for each.
    </p>

    <LawsExplorer />

    <p>
      The working idea that fits these numbers is a script with two layers. A layout layer holds
      letters that show where a word sits, such as the sign that opens a recipe or the endings that
      close a line. A word layer holds a few thousand roots that change with the subject of the
      page. The model is close to the nomenclators used by 15th-century chanceries, codes that write
      word parts instead of letters. It fits every number above. It is a model under test, not a
      reading.
    </p>

    <h3>Step 5. What is the text not?</h3>
    <p>
      Closing wrong ideas is as useful as finding right ones, because the field has been crowded with
      confident claims. Here, 36 proposed ciphers, languages and published “solutions” have been
      tested and closed. Each idea went through the same four stages.
    </p>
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

    <TestsDashboard />

    <p>
      Chart 6 lists every closed idea. Filter by group, or search for a language or a plant, and open
      any entry to read the test and its result.
    </p>

    <ClosedIdeas />
  </section>
);

export default Script;
