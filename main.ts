// Entry for "A Poem for the Last Message You Never Sent" (program/v1, Node 22, standard library only).
// It writes one fixed poem, drafted and shaped with AI help, to /output/entry.txt.
// The gate takes UTF-8 text of 1 to 1,000 characters that is not only white space, and the judge
// reads exactly the bytes written, line ends included, so write no line end you do not mean to show.
// The poem: a 2 a.m. draft that never left the phone — an apology and an "I miss you" typed,
// re-read through the other person's eyes, and left unsent, kept in drafts like a letter
// with no stamp and no address.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POEM = [
  'At 2 a.m. the screen is the only light in the room,',
  'and your name still sits at the top of it,',
  'the cursor blinking like a pulse that will not slow down.',
  '',
  "I typed it all — I'm sorry. I miss you. Come back. —",
  'then read it the way you would: too late,',
  'too small, too much. My thumb hovered over send',
  'until the words went cold.',
  '',
  'Every morning the phone hands the draft back,',
  'patient as a dog at the door, waiting',
  'for a hand that never comes.',
  '',
  'Somewhere you sleep through a message that never arrived,',
  'dreaming in a quiet house where I am only',
  'the sound of nothing sent.',
  '',
  'I loved you in the space between the keys.',
  'I still do. The draft is where I keep it —',
  'unsent, unforgiven, unending:',
  'a letter with no stamp, no address,',
  'only your name, and the dark, and me.',
].join('\n');

const length = [...POEM].length;
if (length < 1 || length > 1000 || !/\S/.test(POEM)) {
  throw new Error(`poem is ${length} characters; the gate needs 1 to 1,000 with a non-space character`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), POEM);
