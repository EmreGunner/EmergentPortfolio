import React from 'react';
import SectionHeading from '../SectionHeading';
import { Figure, FigureImage } from '../Figure';
import RingExplorer from '../exhibits/RingExplorer';
import SixChecks from '../exhibits/SixChecks';
import PlanPanel from '../exhibits/PlanPanel';

const Remaining = () => (
  <section>
    <SectionHeading id="remaining" />

    <h3>Step 6. Can words be tied to pictures? (in progress)</h3>
    <p>
      Pictures are the only outside evidence the book offers about its own text. If a word could be
      tied to something drawn next to it, that would be a first anchor. The best candidate so far
      sits beside the physician on f85r2, the figure shown in Figure 4. The writing around that page
      runs in a ring of 35 words. In the quarter beside the physician, a three-word phrase appears
      twice, and only its middle word changes. The German source has the same shape at the same
      place: “at one time … at another time …”.
    </p>

    <Figure
      number={10}
      caption="The ring words as they appear in the manuscript. Left: words 15 to 19 (otchedy olkaiin odar aloees otchedy). Centre: word 19. Right: words 20 and 21 (qotedaiin odar)."
    >
      <FigureImage voynich src="/images/voynich/ring-15-19.jpg" alt="Scan of ring words 15 to 19" label="Ring words 15–19" />
      <FigureImage voynich src="/images/voynich/ring-19.jpg" alt="Scan of ring word 19" label="Ring word 19" />
      <FigureImage voynich src="/images/voynich/ring-20-21.jpg" alt="Scan of ring words 20 and 21" label="Ring words 20–21" />
    </Figure>

    <p>
      Two numbers say how unusual the phrase is. Of the 84 rings in the whole book, it is the only
      one that holds a repeated phrase with a changed middle word. And shuffling the ring’s own words
      builds such a phrase only about once in 250 tries (p 0.004; 0.005 in the second transcription).
      Chart 7 lets you read the ring word by word, in either direction, with the German verse placed
      under it.
    </p>

    <RingExplorer />

    <p>
      What this does and does not show: the phrase was built on purpose, and it sits where the source
      has a contrast. It does not show that <em>olkaiin</em> means “one”. The shape was noticed
      before the test was frozen, and a planted check of the method reached 62%, below the 80% bar
      set in advance. So it is a lead, not a reading. One prediction made from it has come true, in
      the counter-clockwise reading, and one has failed. Two more hits would make it the first word
      carried by prediction.
    </p>

    <p>Chart 8 shows the six checks on the whole f85r2 comparison, including the one that failed.</p>

    <SixChecks />

    <h3>Step 7. Can a first word be read? (next)</h3>
    <p>
      A word counts as read only when independent evidence confirms its meaning. The test for this is
      designed and fixed in advance, which means the pass mark is written down before any word is
      tried. No word has passed it yet, and this note says so plainly.
    </p>
    <p>
      What happens next is written down as a two-week plan. It starts by collating the German source
      passages and ends by publishing the evidence, including the misses.
    </p>

    <PlanPanel />
  </section>
);

export default Remaining;
