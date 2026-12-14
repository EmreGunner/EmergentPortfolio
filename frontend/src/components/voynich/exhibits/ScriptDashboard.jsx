import React, { useState } from 'react';
import ExhibitPanel, { SubPanel } from './ExhibitPanel';
import {
  EntropyChart, SpacesChart, LineEndChart, WordAnatomy, EndingsChart, RecipeDots, TranscriptionToggle,
} from './ScriptCharts';

/** Six small charts that describe how the script behaves (Step 4). */
const ScriptDashboard = () => {
  const [transcription, setTranscription] = useState('zl3b');

  return (
    <ExhibitPanel
      label="Chart 3"
      title="How the script behaves, in six measurements"
      question="Each number was measured on two independent transcriptions of the whole book. A rule counts only when it holds in both. Switch the transcription to see the line-end chart change."
      controls={<TranscriptionToggle value={transcription} onChange={setTranscription} />}
    >
      <div className="ex-grid">
        <SubPanel
          title="3a. Too predictable for plain language"
          question="How well does one sign predict the next? Lower means more predictable (bits of second-order entropy)."
          takeaway="A letter-for-letter cipher of Latin, German, English, Hebrew, Icelandic or Italian keeps that language’s score. The Voynich is far below all of them, so it is not a simple letter code of these languages. Invented gibberish can also score this low, so the number alone does not prove meaning."
          source="Lindemann and Bowern 2020, published data (Takahashi transcription)."
        >
          <EntropyChart />
        </SubPanel>

        <SubPanel
          title="3b. Some words live at the end of lines"
          question="How much more often a word sits last in its line than the average word does."
          takeaway="The script has special forms for the end of a line, the way some scripts have final letters. John Tiltman described line-end signs in 1967; this measures them."
          source={`Showing transcription ${transcription === 'zl3b' ? 'ZL3b' : 'IT2a'}.`}
        >
          <LineEndChart transcription={transcription} />
        </SubPanel>

        <SubPanel
          title="3c. The spaces are predictable"
          question="Share of the uncertainty about word spaces explained by the neighbouring signs, on text the model had not seen."
          takeaway="The model places the scribe’s spaces correctly 95% of the time. Spaces follow the shape of the signs more than they do in real languages, as if words were assembled from parts with fixed joins."
        >
          <SpacesChart />
        </SubPanel>

        <SubPanel
          title="3d. Words are built from parts"
          question="Most words split into a front, a root and an ending, in a fixed order. Hover a part in the key to light it."
          takeaway="The letter o comes before k or t 73% of the time, but before ch or sh about 1%. There are 114 forbidden sign-to-sign steps. This looks like a spelling system applied with discipline."
        >
          <WordAnatomy />
        </SubPanel>

        <SubPanel
          title="3e. A word’s ending chooses the next word"
          question="How often the next word starts with qo-, compared with the average (×1)."
          takeaway="Neighbouring words are linked through their endings, the way grammar links words. In German and Latin test texts the same measure carries 7–19% of the signal. Here the ending carries 72%."
        >
          <EndingsChart />
        </SubPanel>

        <SubPanel
          title="3f. Recipes open with the same sign"
          question="The last section has 292 short paragraphs marked with stars, probably recipes."
          takeaway="A paragraph-opening sign, like the rubric or capital that opens each recipe in German house books."
        >
          <RecipeDots />
        </SubPanel>
      </div>
    </ExhibitPanel>
  );
};

export default ScriptDashboard;
