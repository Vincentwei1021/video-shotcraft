// render-stills-fast.mjs — 单浏览器复用批量抽取预览静帧（~1.8s / 5 帧）
// 替代并发多条 `npx remotion still` CLI（每次单独拉起完整 Chrome + HTTP 服务会抢占 CPU）。
//
// 用法（在 Remotion 工程根目录执行）：
//   node render-stills-fast.mjs <entryOrBuildDir> <compositionId> <outDir> [options] <frame>:<file.png> [...]
//
// 选项：
//   --bundle-dir=<dir>         传入源码入口时全量刷新到此目录，默认 build；只能替换空目录或 Remotion bundle
//   --props=<pathOrJson>       JSON 文件路径或内联 JSON 字符串，作为 inputProps（跨平台推荐写 .json 文件）
//   --browser-executable=<p>   指定 Chrome / chrome-headless-shell 可执行文件路径（也可设 REMOTION_BROWSER_EXECUTABLE）
//
// 示例：
//   node render-stills-fast.mjs src/index.ts AiflPromo out/qa 30:hook.png 120:cta.png
//   node render-stills-fast.mjs build AiflPromo out/qa --props=props-en.json 30:hook-en.png 120:cta-en.png

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Derive Remotion's platform/arch directory name and executable name for chrome-headless-shell.
 */
export function getHeadlessShellSpec(platform = os.platform(), arch = os.arch()) {
  if (platform === 'darwin') {
    const tag = arch === 'arm64' ? 'mac-arm64' : 'mac-x64';
    return { tag, exe: 'chrome-headless-shell' };
  }
  if (platform === 'linux') {
    const tag = arch === 'arm64' ? 'linux-arm64' : 'linux64';
    const exe = arch === 'arm64' ? 'headless_shell' : 'chrome-headless-shell';
    return { tag, exe };
  }
  if (platform === 'win32') {
    return { tag: 'win64', exe: 'chrome-headless-shell.exe' };
  }
  return null;
}

/**
 * Look up an optional shared chrome-headless-shell binary cached under ~/.cache/remotion.
 */
export function detectSharedHeadlessShell({
  homeDir = os.homedir(),
  platform = os.platform(),
  arch = os.arch(),
  existsSync = fs.existsSync,
} = {}) {
  const spec = getHeadlessShellSpec(platform, arch);
  if (!spec) return null;
  const candidate = path.join(
    homeDir,
    '.cache',
    'remotion',
    'chrome-headless-shell',
    spec.tag,
    `chrome-headless-shell-${spec.tag}`,
    spec.exe,
  );
  return existsSync(candidate) ? candidate : null;
}

/**
 * Resolve browser executable priority: CLI flag -> REMOTION_BROWSER_EXECUTABLE -> shared cache -> undefined.
 */
export function resolveBrowserExecutable(cliExecutable, { env = process.env, existsSync = fs.existsSync, ...cacheOpts } = {}) {
  if (cliExecutable) return cliExecutable;
  if (env.REMOTION_BROWSER_EXECUTABLE) return env.REMOTION_BROWSER_EXECUTABLE;
  return detectSharedHeadlessShell({ existsSync, ...cacheOpts }) ?? undefined;
}

/**
 * Parse a `<frame>:<file>` job descriptor into a validated { frame, file } pair.
 */
export function parseFrameJob(arg) {
  const sep = arg.indexOf(':');
  if (sep <= 0) {
    throw new Error(`Invalid frame:file argument "${arg}" (expected e.g. 120:hero.png)`);
  }
  const rawFrame = arg.slice(0, sep);
  const file = arg.slice(sep + 1);
  if (!/^\d+$/.test(rawFrame) || !file) {
    throw new Error(`Invalid frame:file argument "${arg}" (expected non-negative integer frame and filename)`);
  }
  return { frame: Number(rawFrame), file };
}

/**
 * Parse positional arguments and --bundle-dir / --props / --browser-executable flags in any order.
 */
export function parseCliArgs(argv) {
  let bundleDir = 'build';
  let propsArg;
  let browserExecutableArg;
  const positionals = [];

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--bundle-dir' && i + 1 < argv.length) {
      bundleDir = argv[++i];
    } else if (token.startsWith('--bundle-dir=')) {
      bundleDir = token.slice('--bundle-dir='.length);
    } else if (token === '--props' && i + 1 < argv.length) {
      propsArg = argv[++i];
    } else if (token.startsWith('--props=')) {
      propsArg = token.slice('--props='.length);
    } else if (token === '--browser-executable' && i + 1 < argv.length) {
      browserExecutableArg = argv[++i];
    } else if (token.startsWith('--browser-executable=')) {
      browserExecutableArg = token.slice('--browser-executable='.length);
    } else if (token.startsWith('--')) {
      throw new Error(`Unknown option: ${token}`);
    } else {
      positionals.push(token);
    }
  }

  if (positionals.length < 4) {
    throw new Error(
      'Usage: node render-stills-fast.mjs <entryOrBuildDir> <compositionId> <outDir> [--bundle-dir=build] [--props=props.json] [--browser-executable=path] <frame>:<file.png> [...]',
    );
  }

  const [entryOrBuildDir, compId, outDir, ...frameArgs] = positionals;
  const jobs = frameArgs.map(parseFrameJob);
  const destinations = new Set();
  for (const { file } of jobs) {
    const output = path.join(path.resolve(outDir), file);
    if (destinations.has(output)) {
      throw new Error(`Duplicate still output: ${output}. Use a different filename for each frame.`);
    }
    destinations.add(output);
  }
  return {
    entryOrBuildDir,
    compId,
    outDir,
    bundleDir,
    propsArg,
    browserExecutableArg,
    jobs,
  };
}

/**
 * Resolve --props from a JSON file path or an inline JSON object string.
 */
export function resolveInputProps(propsArg, cwd = process.cwd(), { existsSync = fs.existsSync, readFileSync = fs.readFileSync } = {}) {
  if (!propsArg) return undefined;
  const trimmed = propsArg.trim();
  const maybeFile = path.resolve(cwd, trimmed);
  const raw = existsSync(maybeFile) ? readFileSync(maybeFile, 'utf8') : trimmed;
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('--props must resolve to a JSON object');
  }
  return parsed;
}

function isBundle(dir) {
  const index = path.join(dir, 'index.html');
  return fs.lstatSync(index, { throwIfNoEntry: false })?.isFile() &&
    fs.lstatSync(path.join(dir, 'bundle.js'), { throwIfNoEntry: false })?.isFile() &&
    fs.readFileSync(index, 'utf8').includes('window.remotion_staticBase');
}

function assertReplaceableBundle(dir) {
  const stat = fs.lstatSync(dir, { throwIfNoEntry: false });
  if (!stat) return false;
  if (!stat.isDirectory() || (fs.readdirSync(dir).length > 0 && !isBundle(dir))) {
    throw new Error(`Refusing to replace a non-bundle path: ${dir}. Choose an empty --bundle-dir.`);
  }
  return true;
}

const isWithin = (dir, file) => {
  const rel = path.relative(dir, file);
  return !path.isAbsolute(rel) && rel !== '..' && !rel.startsWith(`..${path.sep}`);
};

function realPathWithMissingTail(file) {
  try {
    return fs.realpathSync.native(file);
  } catch (error) {
    const parent = path.dirname(file);
    if (error.code !== 'ENOENT' || parent === file) throw error;
    if (fs.lstatSync(file, { throwIfNoEntry: false })?.isSymbolicLink()) {
      throw new Error(`Cannot use a path with a broken symlink: ${file}`);
    }
    return path.join(realPathWithMissingTail(parent), path.basename(file));
  }
}

/** Reject both direct descendants and aliases before replacing a bundle. */
export function assertSeparateBundlePaths(bundle, entry, outDir, outputs) {
  const physicalBundle = realPathWithMissingTail(bundle);
  for (const file of [entry, outDir, ...outputs]) {
    if (isWithin(bundle, file) || isWithin(physicalBundle, realPathWithMissingTail(file))) {
      throw new Error(`The source entry and still outputs must be outside --bundle-dir: ${file}`);
    }
  }
}

/**
 * Stage on the same filesystem so a failed bundle leaves the previous build
 * untouched and a successful one never inherits its files.
 */
export async function refreshBundle(outDir, build) {
  assertReplaceableBundle(outDir);
  const parent = path.dirname(outDir);
  fs.mkdirSync(parent, { recursive: true });
  const staging = fs.mkdtempSync(path.join(parent, '.remotion-bundle-'));
  const next = path.join(staging, 'next');
  const previous = path.join(staging, 'previous');
  let keepBackup = false;
  try {
    await build(next);
    if (!isBundle(next)) throw new Error('Remotion did not produce a complete bundle.');
    const hadPrevious = assertReplaceableBundle(outDir);
    if (hadPrevious) fs.renameSync(outDir, previous);
    try {
      fs.renameSync(next, outDir);
    } catch (error) {
      if (hadPrevious) {
        try {
          fs.renameSync(previous, outDir);
        } catch {
          keepBackup = true;
          throw new Error(`Could not publish the bundle. The previous build is saved at ${previous}.`, { cause: error });
        }
      }
      throw error;
    }
    return outDir;
  } finally {
    if (!keepBackup) fs.rmSync(staging, { recursive: true, force: true });
  }
}

export function runProjectBundle(projectRequire, entry, destination) {
  // The CLI reads remotion.config.ts (custom public dir, webpack overrides,
  // etc.). Projects using just the JS packages still use the bundler API.
  let manifest;
  try {
    manifest = projectRequire.resolve('@remotion/cli/package.json');
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
    const { bundle } = projectRequire('@remotion/bundler');
    return bundle({ entryPoint: entry, outDir: destination });
  }
  const cli = path.resolve(path.dirname(manifest), projectRequire(manifest).bin.remotion);
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [cli, 'bundle', entry, `--out-dir=${destination}`], {
      stdio: ['ignore', 'pipe', 'pipe'], // Never prompt to edit .gitignore.
    });
    child.stdout.pipe(process.stdout, { end: false });
    child.stderr.pipe(process.stderr, { end: false });
    child.once('error', reject);
    child.once('close', (code, signal) => {
      if (code === 0) resolve();
      else reject(new Error(`Remotion bundle failed (${signal ?? `exit ${code}`}).`));
    });
  });
}

async function runCli(argv) {
  const { entryOrBuildDir, compId, outDir, bundleDir, propsArg, browserExecutableArg, jobs } = parseCliArgs(argv);
  const cwd = process.cwd();
  const resolvedOutDir = path.resolve(cwd, outDir);
  const outputs = jobs.map(({ file }) => path.join(resolvedOutDir, file));
  const inputProps = resolveInputProps(propsArg, cwd);

  // Resolve Remotion packages from the target Remotion project CWD so the script works anywhere.
  const projectRequire = createRequire(path.resolve(cwd, 'package.json'));
  const { openBrowser, selectComposition, renderStill } = projectRequire('@remotion/renderer');

  const sourcePath = path.resolve(cwd, entryOrBuildDir);
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Entry or build path does not exist: ${sourcePath}`);
  }

  let serveUrl = sourcePath;
  if (fs.statSync(sourcePath).isFile()) {
    const outBundle = path.resolve(cwd, bundleDir);
    const checkPaths = () => assertSeparateBundlePaths(outBundle, sourcePath, resolvedOutDir, outputs);
    checkPaths();
    const tb = Date.now();
    serveUrl = await refreshBundle(outBundle, async (next) => {
      await runProjectBundle(projectRequire, sourcePath, next);
      checkPaths();
    });
    console.log(`Bundled ${entryOrBuildDir} -> ${bundleDir} in ${Date.now() - tb}ms`);
  }

  fs.mkdirSync(resolvedOutDir, { recursive: true });

  const t0 = Date.now();
  const browserExecutable = resolveBrowserExecutable(browserExecutableArg);
  const browser = await openBrowser('chrome', {
    chromeMode: 'headless-shell',
    ...(browserExecutable ? { browserExecutable } : {}),
  });

  try {
    // Pass `puppeteerInstance` (not `browserInstance`, which @remotion/renderer silently ignores).
    const composition = await selectComposition({
      serveUrl,
      id: compId,
      ...(inputProps ? { inputProps } : {}),
      puppeteerInstance: browser,
    });

    for (const [i, { frame, file }] of jobs.entries()) {
      const tf = Date.now();
      const output = outputs[i];
      fs.mkdirSync(path.dirname(output), { recursive: true });
      await renderStill({
        composition,
        serveUrl,
        output,
        frame,
        ...(inputProps ? { inputProps } : {}),
        puppeteerInstance: browser,
      });
      console.log(`Rendered ${file} (f${frame}) in ${Date.now() - tf}ms`);
    }
  } finally {
    await browser.close({ silent: true });
  }

  console.log(`TOTAL single-browser stills (${jobs.length}): ${Date.now() - t0}ms`);
}

const isMainModule =
  typeof process.argv[1] === 'string' && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isMainModule) {
  runCli(process.argv.slice(2)).catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  });
}
