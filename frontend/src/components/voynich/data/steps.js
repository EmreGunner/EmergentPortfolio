/**
 * The seven steps toward reading the manuscript.
 * state: 'done' | 'partial' | 'next' (drives the progress strip and status marks)
 */
export const steps = [
  {
    n: 1,
    title: 'When it was made',
    question: 'When was the book made?',
    result: '1404–1438, from four radiocarbon-dated parchment samples.',
    status: 'Settled',
    state: 'done',
  },
  {
    n: 2,
    title: 'Where it was made',
    question: 'Where was it made?',
    result: 'The Alpine belt between northern Italy and southern Germany.',
    status: 'Narrowed',
    state: 'done',
  },
  {
    n: 3,
    title: 'Which books its artist used',
    question: 'Which books did the artist draw on?',
    result: 'Illustrated German health books of 1443–1460, object for object. A possible link to Florentine paintings.',
    status: 'Found',
    state: 'done',
  },
  {
    n: 4,
    title: 'How the script behaves',
    question: 'How does the script behave?',
    result: '17 measured rules.',
    status: 'Measured',
    state: 'done',
  },
  {
    n: 5,
    title: 'What it is not',
    question: 'What is the text not?',
    result: '36 proposed ciphers, languages and published “solutions” tested and closed.',
    status: 'Ruled out',
    state: 'done',
  },
  {
    n: 6,
    title: 'Tie words to pictures',
    question: 'Can any words be tied to pictures?',
    result: 'One candidate phrase, beside the physician on f85r2.',
    status: 'In progress',
    state: 'partial',
  },
  {
    n: 7,
    title: 'Read the first word',
    question: 'Can a first word be read?',
    result: 'No word has passed the test yet.',
    status: 'Next',
    state: 'next',
  },
];
