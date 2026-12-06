import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  detectSharedHeadlessShell,
  parseCliArgs,
  parseFrameJob,
  resolveBrowserExecutable,
  resolveInputProps,
} from './render-stills-fast.mjs';

describe('render-stills-fast CLI helpers', () => {
  it('parses frame:file jobs and rejects invalid inputs', () => {
    expect(parseFrameJob('0:open.png')).toEqual({ frame: 0, file: 'open.png' });
    expect(parseFrameJob('145:sub/shot.png')).toEqual({ frame: 145, file: 'sub/shot.png' });
    expect(() => parseFrameJob('145')).toThrow();
    expect(() => parseFrameJob('-5:bad.png')).toThrow();
    expect(() => parseFrameJob('abc:bad.png')).toThrow();
    expect(() => parseFrameJob('10:')).toThrow();
  });

  it('parses flags in any position alongside frame jobs', () => {
    const parsed = parseCliArgs([
      'src/index.ts',
      'AiflPromo',
      'out/qa',
      '--props=props-en.json',
      '--bundle-dir',
      'dist-build',
      '--browser-executable=/custom/chrome',
      '10:a.png',
      '90:b.png',
    ]);

    expect(parsed).toEqual({
      entryOrBuildDir: 'src/index.ts',
      compId: 'AiflPromo',
      outDir: 'out/qa',
      bundleDir: 'dist-build',
      propsArg: 'props-en.json',
      browserExecutableArg: '/custom/chrome',
      jobs: [
        { frame: 10, file: 'a.png' },
        { frame: 90, file: 'b.png' },
      ],
    });
  });

  it('rejects unknown flags or too few positional arguments', () => {
    expect(() => parseCliArgs(['build', 'AiflPromo', 'out/qa'])).toThrow();
    expect(() => parseCliArgs(['build', 'AiflPromo', 'out/qa', '--unknown', '1:a.png'])).toThrow();
  });

  it('resolves inputProps from JSON file or inline JSON string', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vs-props-'));
    try {
      const jsonFile = path.join(tmpDir, 'props-en.json');
      fs.writeFileSync(jsonFile, JSON.stringify({ lang: 'en', bgm: false }));
      expect(resolveInputProps('props-en.json', tmpDir)).toEqual({ lang: 'en', bgm: false });
      expect(resolveInputProps('{"lang":"zh"}', tmpDir)).toEqual({ lang: 'zh' });
      expect(() => resolveInputProps('[1,2,3]', tmpDir)).toThrow();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('resolves shared chrome-headless-shell cache across platforms', () => {
    const winExe = path.join(
      'C:\\Users\\demo',
      '.cache',
      'remotion',
      'chrome-headless-shell',
      'win64',
      'chrome-headless-shell-win64',
      'chrome-headless-shell.exe',
    );
    expect(
      detectSharedHeadlessShell({
        homeDir: 'C:\\Users\\demo',
        platform: 'win32',
        arch: 'x64',
        existsSync: (p) => p === winExe,
      }),
    ).toBe(winExe);

    expect(
      resolveBrowserExecutable('/cli/chrome', {
        env: { REMOTION_BROWSER_EXECUTABLE: '/env/chrome' },
        existsSync: () => true,
      }),
    ).toBe('/cli/chrome');

    expect(
      resolveBrowserExecutable(undefined, {
        env: { REMOTION_BROWSER_EXECUTABLE: '/env/chrome' },
        existsSync: () => true,
      }),
    ).toBe('/env/chrome');

    expect(
      resolveBrowserExecutable(undefined, {
        env: {},
        existsSync: () => false,
      }),
    ).toBeUndefined();
  });
});
