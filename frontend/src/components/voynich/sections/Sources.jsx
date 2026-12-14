import React from 'react';
import SectionHeading from '../SectionHeading';
import DataTable from '../DataTable';
import { Figure, FigureImage } from '../Figure';
import AnnunciationSurvey from '../exhibits/AnnunciationSurvey';
import { matchRows } from '../data/tables';

const matchColumns = [
  { key: 'folio', label: 'Voynich', className: 'lead nowrap' },
  { key: 'detail', label: 'Detail' },
  { key: 'source', label: 'Matching source' },
  { key: 'date', label: 'Date', className: 'nowrap' },
  { key: 'shared', label: 'Shared features' },
  { key: 'differs', label: 'Differences' },
];

const Badge = ({ kind, children }) => <span className={`vx-badge ${kind}`}>{children}</span>;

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
        <strong>Rule used here.</strong> A match is called close only when the same object appears
        with the same specific detail, side by side. In every figure below, a blue frame marks the
        Voynich Manuscript. Each exhibit carries a label for how strong it is:{' '}
        <Badge kind="close">Close match</Badge> same object, same specific details;{' '}
        <Badge kind="habit">Shared habit</Badge> same regional way of drawing;{' '}
        <Badge kind="lead">Lead</Badge> promising, not yet confirmed.
      </p>
    </div>

    <h3>Exhibit A. The old woman and the physician (f85r2) <Badge kind="close">Close match</Badge></h3>
    <p>
      Four figures stand around the wheel on the Voynich page f85r2. Two of them match illustrated
      copies of Heinrich Laufenberg’s <em>Regimen</em>, a German health book written in 1429. Koen
      Gheuens first pointed out the resemblance. The first match is the old woman.
    </p>

    <Figure
      number={3}
      caption="The old woman. Left: Voynich f85r2. Centre: Karlsruhe, Badische Landesbibliothek, Cod. 2790, c. 1455. Right: Berlin, Staatsbibliothek, Ms. germ. fol. 1191, c. 1460."
    >
      <FigureImage voynich src="/images/voynich/img-02.jpg" alt="Voynich f85r2: bent figure with a stick and a loop of beads" label="Voynich f85r2" />
      <FigureImage src="/images/voynich/img-03.jpg" alt="Karlsruhe Cod. 2790: woman with a staff and beads" label="Karlsruhe, c. 1455" />
      <FigureImage src="/images/voynich/img-04.jpg" alt="Berlin mgf 1191: bent old woman with staff and beads" label="Berlin, c. 1460" />
    </Figure>

    <p>The second match is the physician.</p>

    <Figure
      number={4}
      caption="The physician with the flask. Left: Voynich f85r2. Centre: Karlsruhe. Right: Berlin."
    >
      <FigureImage voynich src="/images/voynich/img-05.jpg" alt="Voynich f85r2: figure raising a round vessel" label="Voynich f85r2" />
      <FigureImage src="/images/voynich/img-06.jpg" alt="Karlsruhe: man raising a flask" label="Karlsruhe" />
      <FigureImage src="/images/voynich/img-07.jpg" alt="Berlin: physician raising a flask" label="Berlin" />
    </Figure>

    <p>The features they share are specific:</p>
    <ul>
      <li>A stick held upright in one hand and a loop of beads in the other. Two separate objects held in two hands is a specific combination.</li>
      <li>The body bent or lowered.</li>
      <li>A physician raising a round flask to eye level to inspect urine, which was a standard sign of a physician at the time.</li>
    </ul>
    <p>
      The labels in the source books help. The Berlin verse under the old woman begins{' '}
      <em>Winter zit</em>, “winter time”. A Munich copy tells its painter to draw “a physician who
      inspects the water” (<em>ein artzatt der wasser besicht</em>). The words written beside the
      Voynich physician are the subject of Step 6 (Section 8).
    </p>

    <Figure
      number={5}
      caption="The same exhibits in context. Left: the whole Voynich page f85r2, with four figures around a ring of writing. Centre: Berlin mgf 1191, f. 58r, the old woman above the verse “Winter zit”. Right: Munich Cgm 377, f. 72v, where the painter is told to draw “a physician who inspects the water”."
    >
      <FigureImage voynich src="/images/voynich/f85r2-page.jpg" alt="The whole Voynich page f85r2: a wheel of writing with four small figures around it" label="Voynich f85r2" />
      <FigureImage src="/images/voynich/berlin-f58r.jpg" alt="Berlin mgf 1191 leaf 58r: a painted old woman with staff above a German verse" label="Berlin mgf 1191, f. 58r" />
      <FigureImage src="/images/voynich/munich-f72v.jpg" alt="Munich Cgm 377 f72v: an instruction to the painter, an empty space, then German verse" label="Munich Cgm 377, f. 72v" />
    </Figure>

    <h3>Exhibit B. Sagittarius as a man, not a centaur (f73v) <Badge kind="habit">Shared habit</Badge></h3>
    <p>
      The classical Sagittarius, the archer of the zodiac, is half horse. Some German calendars of
      the 1400s draw a plain archer on foot instead, and so does the Voynich Manuscript on f73v, the
      December wheel. A health book signed in 1443 at Buchau shows the same habit.
    </p>

    <Figure
      number={6}
      caption="Sagittarius drawn as a man. Left: Voynich f73v. Right: University of Pennsylvania, LJS 463, signed 1443."
    >
      <FigureImage voynich src="/images/voynich/img-08.jpg" alt="Voynich f73v: a man in a cap aiming a crossbow" label="Voynich f73v, the December wheel" />
      <FigureImage src="/images/voynich/img-09.jpg" alt="Penn LJS 463: a man in a cap drawing a bow" label="Penn LJS 463, signed 1443" />
    </Figure>

    <p>
      Both archers are men on foot in a cap and a short belted tunic. One difference is worth
      stating: the Voynich archer holds a crossbow and the Pennsylvania archer a longbow. This is
      therefore a shared regional habit, not a copy. It supports the Upper German setting.
    </p>
    <p>
      The same 1443 book also contains two more of the Voynich themes: a physician raising a flask,
      and a couple bathing in a wooden tub among plants. Three Voynich themes in one dated volume
      makes it a useful witness for the 1440s.
    </p>

    <Figure
      number={7}
      caption="Penn LJS 463. Left: a standing physician raising a round flask. Centre: a man and a woman bathing in a wooden tub among plants. Right: the red Latin colophon, with the date 1443 written below."
    >
      <FigureImage src="/images/voynich/penn-physician.jpg" alt="Penn LJS 463: standing physician raising a round flask" label="The flask physician" />
      <FigureImage src="/images/voynich/penn-bath.jpg" alt="Penn LJS 463: a man and a woman bathing in a wooden tub among plants" label="A couple in a wooden bath" />
      <FigureImage src="/images/voynich/penn-colophon.jpg" alt="Red Latin colophon of Penn LJS 463 with the date 1443 written below" label="Colophon, dated 1443" />
    </Figure>

    <h3>Exhibit C. An Annunciation in the corners of f86v3 <Badge kind="close">Close match</Badge> <Badge kind="lead">Florence: lead</Badge></h3>
    <p>
      At the Voynich 2026 conference, Koen Gheuens and a co-author read two corner details of f86v3
      as the Annunciation, the scene in which the angel Gabriel tells Mary that she will bear a
      child. In Annunciation paintings, a dove, which stands for the Holy Spirit, travels down a band
      of rays sent by God. The bird on f86v3 does the same. The talk cited an Alsatian Bible of 1460
      for the same motif, and the reader described in Section 9 found the page.
    </p>

    <Figure
      number={8}
      caption="Left: a small bird inside a band of parallel lines, Voynich f86v3, upper right. Centre: the Annunciation in Solothurn, Zentralbibliothek, Cod. S II 43, f. 333v, Lauber workshop, Alsace, c. 1460. Right: a half-hidden figure stretching out a hand, with short lines leaving it, Voynich f86v3, lower left."
    >
      <FigureImage voynich src="/images/voynich/img-10.jpg" alt="Voynich f86v3: a small bird inside a band of parallel lines" label="Voynich f86v3, upper right" />
      <FigureImage src="/images/voynich/img-11.jpg" alt="Solothurn S II 43 f.333v: God in a cloud sends rays to Mary and a dove flies down along them" label="Solothurn S II 43, f. 333v" />
      <FigureImage voynich src="/images/voynich/img-12.jpg" alt="Voynich f86v3: a half-hidden figure stretches out a hand; short lines leave it" label="Voynich f86v3, lower left" />
    </Figure>

    <ul>
      <li>A small bird with spread wings, flying down inside a band of parallel rays.</li>
      <li>A half-length figure sending rays from an outstretched hand.</li>
      <li>One difference: the Lauber picture sends its rays from God’s mouth, the usual German form, while the Voynich cone is a round opening.</li>
    </ul>
    <p>
      The second detail, rays from a hand, has not yet been found in any book in the library. Folio
      is searching every book for it. The survey below explains why the talk points to Florence.
    </p>

    <AnnunciationSurvey />

    <h3>Exhibit D. A figure holds up a flower <Badge kind="weak">Weaker on its own</Badge></h3>
    <Figure
      number={9}
      caption="Left: Voynich f85r2, third figure, raising a flower. Right: Karlsruhe, a woman holding a flower, spring."
    >
      <FigureImage voynich src="/images/voynich/f85r2-flower.jpg" alt="Voynich f85r2: a figure raising a flower" label="Voynich f85r2" />
      <FigureImage src="/images/voynich/karlsruhe-flower.jpg" alt="Karlsruhe: a woman holding a flower, spring" label="Karlsruhe, spring" />
    </Figure>
    <p>
      A flower is a common sign of spring, so this match alone proves little. It counts here because
      it stands on the same page as Exhibit A, in the same seasonal set. Berlin’s spring leaves are
      lost. The fourth Voynich figure points with an empty hand and has no clear counterpart.
    </p>
    <p>
      <strong>Score for f85r2:</strong> 2 of its 4 figures match the Laufenberg cycle closely, 1
      matches as a type, 1 is unmatched. All six checks were fixed before they were run, on both
      transcriptions (Chart 8).
    </p>

    <h3>The matches in one table</h3>
    <DataTable
      number={8}
      title="The four matches in this section."
      columns={matchColumns}
      rows={matchRows}
      note="The first three rows point to German health books and calendars of 1443–1460. The fourth points to Alsace, and through the survey of rays to Florence."
    />
  </section>
);

export default Sources;
