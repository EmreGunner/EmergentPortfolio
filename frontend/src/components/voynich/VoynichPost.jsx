import React, { useEffect } from 'react';
import Navigation from '../Navigation';
import Footer from '../Footer';
import Toc from './Toc';
import StepStrip from './StepStrip';
import KeyNumbers from './exhibits/KeyNumbers';
import WhatItIs from './sections/WhatItIs';
import History from './sections/History';
import EarlierResearch from './sections/EarlierResearch';
import Plan from './sections/Plan';
import WhenWhere from './sections/WhenWhere';
import Sources from './sections/Sources';
import Script from './sections/Script';
import Remaining from './sections/Remaining';
import FolioTool from './sections/FolioTool';
import { Limits, Contact, BackMatter } from './sections/Closing';
import './article.css';

const TITLE = 'The Voynich Manuscript: a progress report on reading a book no one can read';
const DESCRIPTION =
  'What the Voynich Manuscript is, what earlier researchers tried, and what five of seven steps toward reading it have established so far.';

/** Sets the tab title and description while the article is open, then restores them. */
const useDocumentMeta = (title, description) => {
  useEffect(() => {
    const previousTitle = document.title;
    let meta = document.querySelector('meta[name="description"]');
    const created = !meta;
    if (created) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    const previousDescription = meta.getAttribute('content');

    document.title = `${title} | Emre Guner`;
    meta.setAttribute('content', description);

    return () => {
      document.title = previousTitle;
      if (created) {
        meta.remove();
      } else if (previousDescription !== null) {
        meta.setAttribute('content', previousDescription);
      }
    };
  }, [title, description]);
};

const VoynichPost = () => {
  useDocumentMeta(TITLE, DESCRIPTION);

  return (
    <div className="bg-[#FFFEFC] min-h-screen">
      <Navigation />

      <main className="vx pt-32 pb-24">
        <div className="max-w-[1100px] mx-auto px-6">
          <p className="vx-crumbs">
            <a href="/">Home</a> / <a href="/#blog">Blog</a> / Research note
          </p>

          <header className="mb-12">
            <p className="vx-kicker">Research note · The Voynich Manuscript</p>
            <h1>{TITLE}</h1>
            <p className="vx-standfirst">
              A plain-language account of the most famous book that nobody can read: what it is,
              what earlier researchers tried, and what five of seven steps toward reading it have
              established so far.
            </p>
            <div className="vx-meta">
              <span><strong>By</strong> Emre Guner</span>
              <span><strong>Published</strong> 14 December 2026</span>
              <span><strong>Reading time</strong> About 20 minutes, with 10 interactive charts</span>
              <span><strong>Status</strong> Research note, not peer reviewed</span>
            </div>
          </header>

          <KeyNumbers />

          <div className="grid lg:grid-cols-[210px_minmax(0,1fr)] gap-x-14 gap-y-8">
            <aside>
              <Toc />
            </aside>

            <article className="vx-prose" lang="en">
              <div className="vx-brief">
                <h2>In brief</h2>
                <ul>
                  <li>
                    The Voynich Manuscript is a hand-written book of about 240 parchment pages, held
                    at Yale University. It is written in a script that no one has been able to read.
                  </li>
                  <li>
                    Its parchment was made between 1404 and 1438. Codebreakers who broke some of the
                    hardest ciphers of the Second World War have studied it, and no proposed reading
                    has been independently verified.
                  </li>
                  <li>
                    This note reports five of seven steps toward reading it: when it was made, where,
                    which books its artist used, how the script behaves, and what it is not.
                  </li>
                  <li>
                    New here: figures in the manuscript match dated German health books of 1443–1460
                    object for object, and one detail may point to Florentine Annunciation paintings.
                  </li>
                  <li>No word has been read yet.</li>
                </ul>
                <StepStrip />
              </div>

              <WhatItIs />
              <History />
              <EarlierResearch />
              <Plan />
              <WhenWhere />
              <Sources />
              <Script />
              <Remaining />
              <FolioTool />
              <Limits />
              <Contact />
              <BackMatter />
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VoynichPost;
