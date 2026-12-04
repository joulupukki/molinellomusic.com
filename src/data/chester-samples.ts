// Chester sound samples, shown in order on /microphones/chester#sound-samples.
// Each clip plays its MP3 in the page and offers both files for download.
//
// The audio files are served from static.molinellomusic.com (S3 bucket
// `static.molinellomusic.com`, folder `chester/`, behind CloudFront), not from
// this repo. Each object is uploaded with `Content-Disposition: attachment` so the
// download buttons save the file; the in-page player streams the MP3 regardless.
// The page reads each file's size when the site builds. See README for how to
// add or replace a clip.

const media = 'https://static.molinellomusic.com/chester';

export interface AudioSample {
  /** Shown as the clip number, e.g. "01". */
  number: string;
  title: string;
  /** Optional one-liner under the title, e.g. "Walking line, mid-tempo". */
  note?: string;
  /** Length in seconds, shown before the clip has loaded. */
  duration: number;
  /** Plays in the page and downloads as MP3. */
  mp3: string;
  /** Download only. */
  wav: string;
}

export const chesterSamplesCredit = {
  player: 'Mark Smith',
  band: 'Basin & Grange',
  instrument: 'carved upright bass',
  chain: ['Chester', 'Focusrite Scarlett', 'DAW'],
  processing: 'Each clip normalized to \u22121.0 dB peak. No EQ, compression, or other processing.',
};

export const chesterSamples: AudioSample[] = [
  {
    number: '01',
    title: 'Bluegrass rhythm',
    duration: 24,
    mp3: `${media}/01-Chester-v2-Pizzicato.mp3`,
    wav: `${media}/01-Chester-v2-Pizzicato.wav`,
  },
  {
    number: '02',
    title: 'Up-tempo line with fills',
    duration: 39,
    mp3: `${media}/02-Chester-v2-Pizzicato.mp3`,
    wav: `${media}/02-Chester-v2-Pizzicato.wav`,
  },
  {
    number: '03',
    title: 'Extended take, low to high',
    duration: 79,
    mp3: `${media}/03-Chester-v2-Pizzicato.mp3`,
    wav: `${media}/03-Chester-v2-Pizzicato.wav`,
  },
  {
    number: '04',
    title: 'Arco, slow E minor scale',
    duration: 22,
    mp3: `${media}/04-Chester-v2-Arco.mp3`,
    wav: `${media}/04-Chester-v2-Arco.wav`,
  },
];
