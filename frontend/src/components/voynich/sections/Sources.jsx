import React from 'react';
import SectionHeading from '../SectionHeading';
import DataTable from '../DataTable';
import { Figure, FigureImage } from '../Figure';
import { matchRows } from '../data/tables';

const matchColumns = [
  { key: 'folio', label: 'Voynich', className: 'lead nowrap' },
  { key: 'detail', label: 'Detail' },
  { key: 'source', label: 'Matching source' },
  { key: 'date', label: 'Date', className: 'nowrap' },
  { key: 'shared', label: 'Shared features' },
  { key: 'differs', label: 'Differences' },
];

const Sources = () => (
  <section>
    <SectionHeading id="sources" />

    <h3>Step 3. Which books did the artist draw on?</h3>
    <p>
      Medieval artists copied. They learned poses and props from other books, and a copied figure
      keeps its odd details. If a figure in the Voynich Manuscript has the same pose, the same props
      and the same small details as a figure in a dated manuscript, the Voynich artist probably saw
      that book, or one very like it. The date of the source then gives a check on the date and the
      place of the Voynich Manuscript itself.
    </p>
    <div className="vx-evidence-note">
      <p>
        <strong>Rule used here.</strong> A match is shown only when the same object appears with the
        same detail, side by side. In every figure below, a blue frame marks the Voynich Manuscript.
      </p>
    </div>

    <h3>Exhibit A. The old woman and the physician (f85r2)</h3>
    <p>
      Two of the four figures on the Voynich page f85r2 match illustrated copies of Heinrich
      Laufenberg’s <em>Regimen</em>, a German health book of the 1400s. Koen Gheuens first pointed
      out the resemblance. The first match is the old woman.
    </p>

    <Figure
      number={2}
      caption="The old woman. Left: Voynich f85r2. Centre: Karlsruhe, Badische Landesbibliothek, Cod. 2790, c. 1455. Right: Berlin, Staatsbibliothek, Ms. germ. fol. 1191, c. 1460."
    >
      <FigureImage voynich src="/images/voynich/img-02.jpg" alt="Voynich f85r2: bent figure with a stick and a loop of beads" label="Voynich f85r2" />
      <FigureImage src="/images/voynich/img-03.jpg" alt="Karlsruhe Cod. 2790: woman with staff and beads" label="Karlsruhe, c. 1455" />
      <FigureImage src="/images/voynich/img-04.jpg" alt="Berlin mgf 1191: bent old woman with staff and beads" label="Berlin, c. 1460" />
    </Figure>

    <p>The second match is the physician.</p>

    <Figure
      number={3}
      caption="The physician with the flask. Left: Voynich f85r2. Centre: Karlsruhe. Right: Berlin."
    >
      <FigureImage voynich src="/images/voynich/img-05.jpg" alt="Voynich f85r2: figure raising a round vessel" label="Voynich f85r2" />
      <FigureImage src="/images/voynich/img-06.jpg" alt="Karlsruhe: man raising a flask" label="Karlsruhe" />
      <FigureImage src="/images/voynich/img-07.jpg" alt="Berlin: physician raising a flask" label="Berlin" />
    </Figure>

    <p>The features they share are specific:</p>
    <ul>
      <li>A stick held upright in one hand and a loop of beads in the other.</li>
      <li>The body bent or lowered.</li>
      <li>A physician raising a round flask to eye level to inspect urine, which was a standard way to diagnose illness at the time.</li>
    </ul>
    <p>
      The labels in the source books help. The Berlin copy names the old woman <em>Winter</em>. A
      Munich copy tells its painter to draw “a physician who inspects the water”. The words written
      beside the Voynich physician are the subject of Step 6 (Section 8).
    </p>

    <h3>Exhibit B. Sagittarius as a man, not a centaur (f73v)</h3>
    <p>
      The classical Sagittarius, the archer of the zodiac, is half horse. Some German calendars of
      the 1400s draw a plain archer on foot instead, and so does the Voynich Manuscript on f73v, the
      December wheel. A health book signed in 1443 at Buchau shows the same habit. The same book also
      has the flask-raising physician and a couple bathing in a wooden tub.
    </p>

    <Figure
      number={4}
      caption="Sagittarius drawn as a man. Left: Voynich f73v. Right: University of Pennsylvania, LJS 463, signed 1443."
    >
      <FigureImage voynich src="/images/voynich/img-08.jpg" alt="Voynich f73v: a man in a cap aiming a crossbow" label="Voynich f73v, the December wheel" />
      <FigureImage src="/images/voynich/img-09.jpg" alt="Penn LJS 463: a man in a cap drawing a bow" label="Penn LJS 463, signed 1443" />
    </Figure>

    <p>
      Both archers are men on foot in a cap and a short belted tunic. One difference is worth
      stating: the Voynich archer holds a crossbow and the Pennsylvania archer a longbow. This is
      therefore a shared regional habit, not a copy.
    </p>

    <h3>Exhibit C. An Annunciation in the corners of f86v3</h3>
    <p>
      At the Voynich 2026 conference, Koen Gheuens and a co-author read two corner details of f86v3
      as the Annunciation, the scene in which the angel Gabriel tells Mary that she will bear a
      child. In Annunciation paintings, a dove, which stands for the Holy Spirit, travels down a band
      of rays sent by God. The bird on f86v3 does the same. The talk cited an Alsatian Bible of 1460
      for the same motif, and the reader described in Section 9 found the page.
    </p>

    <Figure
      number={5}
      caption="Left: a small bird inside a band of parallel lines, Voynich f86v3, upper right. Centre: the Annunciation in Solothurn, Zentralbibliothek, Cod. S II 43, f. 333v, Lauber workshop, Alsace, c. 1460. Right: a half-hidden figure stretching out a hand, with short lines leaving it, Voynich f86v3, lower left."
    >
      <FigureImage voynich src="/images/voynich/img-10.jpg" alt="Voynich f86v3: a small bird inside a band of parallel lines" label="Voynich f86v3, upper right" />
      <FigureImage src="/images/voynich/img-11.jpg" alt="Solothurn S II 43 f.333v: God in a cloud sends rays to Mary and a dove flies down along them" label="Solothurn S II 43, f. 333v" />
      <FigureImage voynich src="/images/voynich/img-12.jpg" alt="Voynich f86v3: a half-hidden figure stretches out a hand; short lines leave it" label="Voynich f86v3, lower left" />
    </Figure>

    <ul>
      <li>A small bird with spread wings, flying down inside a band of parallel rays.</li>
      <li>A half-length figure sending rays from an outstretched hand.</li>
    </ul>
    <p>
      A survey of 143 Annunciations painted between 1350 and 1450 adds a second point. Rays leave
      God’s hand in only 13 of them, and 10 of those 13 were painted in Florence. The Voynich artist
      may therefore have known Italy as well as the German lands. This is a lead, not yet proof.
    </p>

    <h3>The matches in one table</h3>
    <DataTable
      number={7}
      title="The four matches in this section."
      columns={matchColumns}
      rows={matchRows}
      note="The first three rows point to German health books and calendars of 1443–1460. The fourth points to Alsace, and through the survey of rays to Florence."
    />
  </section>
);

export default Sources;
