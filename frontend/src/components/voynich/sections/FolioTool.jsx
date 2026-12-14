import React from 'react';
import SectionHeading from '../SectionHeading';
import DataTable from '../DataTable';
import { SingleFigure } from '../Figure';
import { folioRows } from '../data/tables';

const columns = [
  { key: 'measure', label: 'Measure', className: 'lead' },
  { key: 'value', label: 'Value' },
];

const FolioTool = () => (
  <section>
    <SectionHeading id="folio" />

    <p>
      The matches in Section 6 could not have been found by eye. A single picture has to be compared
      with thousands of pages held in many libraries. While working on this research I built several tools. The one that made
      Step 3 practical is a manuscript reader that I call Folio.
    </p>

    <h3>What it does</h3>
    <ol>
      <li><strong>Downloads.</strong> It collects digitised manuscripts from library collections.</li>
      <li>
        <strong>Reads every page.</strong> Text recognition and picture finding run side by side on each
        page. A layout model separates illustrations, main text, margins, initials and stamps.
      </li>
      <li>
        <strong>Searches by example.</strong> A researcher shows it one detail, and it returns the pages
        that look like it. Picture search does not depend on the language or the script.
      </li>
      <li>
        <strong>Keeps the evidence.</strong> Every match is saved with its shelfmark, page, exact region
        and recognised text, so others can check it. Everything runs on one computer, and no document
        leaves the building.
      </li>
    </ol>

    <figure className="vx-fig" id="video-1">
      <video
        className="vx-video"
        controls
        muted
        loop
        playsInline
        preload="none"
        poster="/images/voynich/img-22.jpg"
        aria-label="Folio reading six books at once: text lines in blue, pictures in gold, matches in red"
      >
        <source src="/images/voynich/img-21.mp4" type="video/mp4" />
      </video>
      <figcaption className="vx-cap">
        <strong>Video 1.</strong> Folio reading six books side by side. Blue boxes are lines of text,
        gold boxes are pictures, and red marks a picture checked against a Voynich detail.
      </figcaption>
    </figure>

    <h3>A test on a 915-page Bible</h3>
    <p>
      A conference talk showed one picture from a 915-page Bible made in Alsace around 1460. Folio
      downloaded the whole book and searched it with that picture. It ranked the right page, f. 333v,
      fourth of 915. That page is now the evidence in Exhibit C (Figure 5).
    </p>

    <SingleFigure
      number={6}
      src="/images/voynich/img-13.jpg"
      alt="Four candidate pages from the Lauber Bible; the fourth, f. 333v with the Annunciation, is outlined in gold"
      caption="The first four pages that Folio returned from the 915-page Lauber Bible. The fourth, f. 333v, shows the Annunciation and is outlined in gold."
    />

    <h3>One desk for a whole collection</h3>
    <p>
      A researcher can turn the pages, replay how each page was read, and open any match beside the
      Voynich detail it resembles. Notes and saved references stay with the page.
    </p>

    <SingleFigure
      number={7}
      src="/images/voynich/img-14.jpg"
      alt="Folio interface: a manuscript page with a painted bath detected, the evidence inspector and the matching Voynich detail"
      caption="The Folio workspace: a manuscript page with a painted bath detected, the evidence panel, and the matching Voynich detail."
    />

    <DataTable
      number={8}
      title="Folio in numbers."
      columns={columns}
      rows={folioRows}
    />

    <h3>Use beyond the Voynich Manuscript</h3>
    <p>
      The same method suits any archive that holds many digitised pages. A collection can be searched
      by picture, for example for seals, tughras, illuminations and ornaments, starting from one
      example. Pages can be sorted into illustrations, main text, marginal notes and stamps. Text
      recognition is built so that the model can be replaced: for Ottoman scripts, the model would be
      set up and its accuracy measured on the archive’s own sample pages first. Documents stay with
      the archive, because everything runs locally.
    </p>
  </section>
);

export default FolioTool;
