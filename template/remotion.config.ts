import fs from 'node:fs';
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer('angle');
Config.setConcurrency(4);

// Offline / restricted-network fallback: Remotion normally downloads its own
// Chrome Headless Shell. When that download is unavailable (blocked network,
// air-gapped CI), fall back to a Chromium-family browser already installed on
// the machine. Order: REMOTION_BROWSER_EXECUTABLE env var > well-known Edge /
// Chrome paths. When none is found we leave Remotion's default behaviour intact.
const browserCandidates = [
  process.env.REMOTION_BROWSER_EXECUTABLE,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].filter((candidate): candidate is string => Boolean(candidate));

const browserExecutable = browserCandidates.find((candidate) => fs.existsSync(candidate));
if (browserExecutable) {
  Config.setBrowserExecutable(browserExecutable);
}
