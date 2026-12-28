import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  assertSeparateBundlePaths,
  detectSharedHeadlessShell,
  parseCliArgs,
  parseFrameJob,
  refreshBundle,
  resolveBrowserExecutable,
  resolveInputProps,
  runProjectBundle,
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

describe('source-mode bundle refresh', () => {
  let root;
  let dest;

  const mockBundle = (dir, asset) => {
    fs.mkdirSync(path.join(dir, 'public'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), '<script>window.remotion_staticBase = "/public";</script>');
    fs.writeFileSync(path.join(dir, 'bundle.js'), '// mock build');
    fs.writeFileSync(path.join(dir, 'public', asset), asset);
  };

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'vs-bundle-'));
    dest = path.join(root, 'build');
  });

  afterEach(() => {
    fs.rmSync(root, { recursive: true, force: true });
  });

  it('publishes a fresh bundle without carrying over deleted public assets', async () => {
    await expect(refreshBundle(dest, (next) => mockBundle(next, 'deleted.png'))).resolves.toBe(dest);
    await expect(refreshBundle(dest, (next) => {
      expect(next).not.toBe(dest);
      expect(fs.existsSync(path.join(next, 'public', 'deleted.png'))).toBe(false);
      mockBundle(next, 'current.png');
    })).resolves.toBe(dest);
    expect(fs.readdirSync(path.join(dest, 'public'))).toEqual(['current.png']);
    expect(fs.readdirSync(root)).toEqual(['build']);
  });

  it('leaves the previous build intact if bundling throws', async () => {
    mockBundle(dest, 'old.png');
    await expect(refreshBundle(dest, (next) => {
      mockBundle(next, 'new.png');
      throw new Error('bundle failed');
    })).rejects.toThrow('bundle failed');
    expect(fs.readdirSync(path.join(dest, 'public'))).toEqual(['old.png']);
    expect(fs.readdirSync(root)).toEqual(['build']);
  });

  it('rejects incomplete output without replacing the previous bundle', async () => {
    mockBundle(dest, 'old.png');
    await expect(refreshBundle(dest, (next) => fs.mkdirSync(next))).rejects.toThrow('complete bundle');
    expect(fs.readdirSync(path.join(dest, 'public'))).toEqual(['old.png']);
  });

  it('restores the previous bundle if publishing the new one fails', async () => {
    mockBundle(dest, 'old.png');
    const rename = fs.renameSync;
    const spy = vi.spyOn(fs, 'renameSync').mockImplementation((src, target) => {
      if (path.basename(src) === 'next') throw new Error('publish failed');
      return rename(src, target);
    });
    try {
      await expect(refreshBundle(dest, (next) => mockBundle(next, 'new.png'))).rejects.toThrow('publish failed');
      expect(fs.readdirSync(path.join(dest, 'public'))).toEqual(['old.png']);
      expect(fs.readdirSync(root)).toEqual(['build']);
    } finally {
      spy.mockRestore();
    }
  });

  it('does not replace non-Remotion output or follow a bundle destination symlink', async () => {
    fs.mkdirSync(dest);
    fs.writeFileSync(path.join(dest, 'index.html'), '<html>not a bundle</html>');
    fs.writeFileSync(path.join(dest, 'bundle.js'), '// unrelated website');
    const build = vi.fn();
    await expect(refreshBundle(dest, build)).rejects.toThrow('non-bundle');
    const link = path.join(root, 'link');
    fs.symlinkSync(dest, link, 'junction');
    await expect(refreshBundle(link, build)).rejects.toThrow('non-bundle');
    expect(build).not.toHaveBeenCalled();
    expect(fs.readFileSync(path.join(dest, 'index.html'), 'utf8')).toContain('not a bundle');
  });

  it('keeps source-mode bundling available to JS-API-only projects', async () => {
    const bundle = vi.fn((opts) => mockBundle(opts.outDir, 'new.png'));
    const projectRequire = vi.fn(() => ({ bundle }));
    projectRequire.resolve = () => {
      throw Object.assign(new Error('No CLI installed'), { code: 'MODULE_NOT_FOUND' });
    };
    const entry = path.join(root, 'entry.jsx');
    await refreshBundle(dest, (next) => runProjectBundle(projectRequire, entry, next));
    expect(projectRequire).toHaveBeenCalledWith('@remotion/bundler');
    expect(bundle).toHaveBeenCalledWith({ entryPoint: entry, outDir: expect.any(String) });
    expect(fs.readdirSync(path.join(dest, 'public'))).toEqual(['new.png']);
  });

  it('rejects source and output paths that alias the bundle through a parent symlink', () => {
    mockBundle(dest, 'old.png');
    const project = path.join(root, 'project');
    fs.mkdirSync(project);
    const alias = path.join(project, 'alias');
    fs.symlinkSync(root, alias, 'junction');
    const entry = path.join(root, 'entry.jsx');
    const out = path.join(root, 'out');
    fs.writeFileSync(entry, '// entry');
    const linkedBundle = path.join(alias, 'build');
    expect(() => assertSeparateBundlePaths(dest, entry, path.join(linkedBundle, 'qa'), []))
      .toThrow('must be outside --bundle-dir');
    expect(() => assertSeparateBundlePaths(linkedBundle, path.join(dest, 'bundle.js'), out, []))
      .toThrow('must be outside --bundle-dir');
    expect(() => assertSeparateBundlePaths(dest, entry, path.join(alias, 'out'), []))
      .not.toThrow();
  });

  it('rejects a still file inside the bundle even when its output directory is outside', () => {
    mockBundle(dest, 'old.png');
    const entry = path.join(root, 'entry.jsx');
    expect(() => assertSeparateBundlePaths(dest, entry, root, [path.join(dest, 'still.png')]))
      .toThrow('must be outside --bundle-dir');
  });
});

describe('batch still destinations', () => {
  it('rejects two jobs writing the same normalized output before rendering', () => {
    for (const file of ['hero.png', './hero.png', 'qa/../hero.png']) {
      expect(() => parseCliArgs(['build', 'Demo', 'out', '0:hero.png', '30:' + file]))
        .toThrow(/duplicate.*hero\.png/i);
    }
  });

  it('allows multiple copies of the same frame in different directories', () => {
    expect(parseCliArgs(['build', 'Demo', 'out', '0:a/hero.png', '0:b/hero.png']).jobs).toHaveLength(2);
  });
});
