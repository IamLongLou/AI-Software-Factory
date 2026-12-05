import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import {
  cp,
  lstat,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  readlink,
  rename,
  rm,
  writeFile,
} from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryUrl = 'https://github.com/IamLongLou/AI-Software-Factory.git';
const projectPath = 'projects/multi-ai-chat-desktop';
const syncScript = 'node scripts/pull-upstream.mjs';
const readmeNote =
  'This project is a subdirectory of the upstream monorepo, so a plain `git pull` cannot update it independently. Run `pnpm pull:upstream` to sync this project from the upstream `main` branch. Local-only files are kept; files changed locally are skipped and reported for manual merging.';
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const stateRoot =
  process.env.LOCALAPPDATA ??
  process.env.XDG_STATE_HOME ??
  join(homedir(), '.local', 'state');
const projectId = createHash('sha256').update(projectRoot).digest('hex').slice(0, 16);
const stateDirectory = join(stateRoot, 'multi-ai-chat-desktop', 'upstream-sync');
const statePath = join(stateDirectory, `${projectId}.json`);
const checkoutPath = await mkdtemp(join(tmpdir(), 'multi-ai-chat-desktop-upstream-'));

function hash(value) {
  return createHash('sha256').update(value).digest('hex');
}

function normalizeText(value) {
  return value.replace(/\r\n/g, '\n');
}

async function listFiles(directory, prefix = '') {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const relativePath = prefix ? `${prefix}/${entry.name}` : entry.name;
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listFiles(fullPath, relativePath)));
    } else if (entry.isFile() || entry.isSymbolicLink()) {
      files.push(relativePath);
    }
  }
  return files;
}

async function hashFile(path) {
  const info = await lstat(path).catch((error) => {
    if (error.code === 'ENOENT') return null;
    throw error;
  });
  if (!info) return null;
  if (info.isSymbolicLink()) return hash(`symlink:${await readlink(path)}`);
  if (!info.isFile()) return null;
  return hash(await readFile(path));
}

async function readPreviousState() {
  let state;
  try {
    state = JSON.parse(await readFile(statePath, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return {};
    throw error;
  }

  if (
    state.version !== 1 ||
    state.projectRoot !== projectRoot ||
    !state.files ||
    typeof state.files !== 'object' ||
    Array.isArray(state.files)
  ) {
    throw new Error(`Invalid upstream sync state at ${statePath}`);
  }

  for (const [relativePath, fileHash] of Object.entries(state.files)) {
    const segments = relativePath.split('/');
    if (
      segments.some((segment) => !segment || segment === '.' || segment === '..' || segment.includes('\\')) ||
      !/^[a-f0-9]{64}$/.test(fileHash)
    ) {
      throw new Error(`Invalid upstream sync entry at ${statePath}: ${relativePath}`);
    }
  }

  return state.files;
}

async function copyUpstreamFile(source, destination) {
  await mkdir(dirname(destination), { recursive: true });
  await cp(source, destination, { force: true });
}

async function hasManagedLocalPatch(relativePath, source, destination) {
  if (relativePath === 'package.json') {
    const localPackage = JSON.parse(await readFile(destination, 'utf8'));
    if (localPackage.scripts?.['pull:upstream'] !== syncScript) return false;
    delete localPackage.scripts['pull:upstream'];
    const normalized = `${JSON.stringify(localPackage, null, 2)}\n`;
    const upstream = await readFile(source, 'utf8');
    return normalizeText(normalized) === normalizeText(upstream);
  }

  if (relativePath === 'README.md') {
    const localReadme = await readFile(destination, 'utf8');
    const upstreamReadme = await readFile(source, 'utf8');
    const anchor = 'Useful lifecycle checks:';
    const normalized = normalizeText(localReadme).replace(`${readmeNote}\n\n`, '');
    if (!upstreamReadme.includes(anchor)) return false;
    return normalized === normalizeText(upstreamReadme);
  }

  return false;
}

async function reapplyManagedLocalPatch(relativePath, destination) {
  if (relativePath === 'package.json') {
    const localPackage = JSON.parse(await readFile(destination, 'utf8'));
    localPackage.scripts ??= {};
    localPackage.scripts['pull:upstream'] = syncScript;
    await writeFile(destination, `${JSON.stringify(localPackage, null, 2)}\n`);
  } else if (relativePath === 'README.md') {
    const readme = await readFile(destination, 'utf8');
    const anchor = 'Useful lifecycle checks:';
    await writeFile(destination, readme.replace(anchor, `${readmeNote}\n\n${anchor}`));
  }
}

try {
  execFileSync(
    'git',
    ['clone', '--depth', '1', '--filter=blob:none', '--sparse', repositoryUrl, checkoutPath],
    { stdio: 'inherit' },
  );
  execFileSync('git', ['-C', checkoutPath, 'sparse-checkout', 'set', projectPath], {
    stdio: 'inherit',
  });

  const upstreamRoot = join(checkoutPath, ...projectPath.split('/'));
  const upstreamFiles = await listFiles(upstreamRoot);
  const previousFiles = await readPreviousState();
  const nextFiles = { ...previousFiles };
  const conflicts = [];
  let updated = 0;
  let removed = 0;

  for (const relativePath of upstreamFiles) {
    const source = join(upstreamRoot, ...relativePath.split('/'));
    const destination = join(projectRoot, ...relativePath.split('/'));
    const upstreamHash = await hashFile(source);
    const localHash = await hashFile(destination);
    const previousHash = previousFiles[relativePath];
    const managedPatch =
      localHash !== null &&
      (relativePath === 'package.json' || relativePath === 'README.md') &&
      (await hasManagedLocalPatch(relativePath, source, destination));

    if (
      localHash === null ||
      localHash === upstreamHash ||
      localHash === previousHash ||
      managedPatch
    ) {
      const needsUpdate =
        localHash !== upstreamHash && !(managedPatch && previousHash === upstreamHash);
      if (needsUpdate) {
        await copyUpstreamFile(source, destination);
        if (managedPatch) await reapplyManagedLocalPatch(relativePath, destination);
        updated++;
      }
      nextFiles[relativePath] = upstreamHash;
    } else {
      conflicts.push(relativePath);
    }
  }

  for (const [relativePath, previousHash] of Object.entries(previousFiles)) {
    if (upstreamFiles.includes(relativePath)) continue;

    const destination = join(projectRoot, ...relativePath.split('/'));
    const localHash = await hashFile(destination);
    if (localHash === null || localHash === previousHash) {
      if (localHash !== null) {
        await rm(destination);
        removed++;
      }
      delete nextFiles[relativePath];
    } else {
      conflicts.push(relativePath);
    }
  }

  const commit = execFileSync('git', ['-C', checkoutPath, 'rev-parse', '--short', 'HEAD'], {
    encoding: 'utf8',
  }).trim();
  await mkdir(stateDirectory, { recursive: true });
  const temporaryStatePath = `${statePath}.${process.pid}.tmp`;
  await writeFile(
    temporaryStatePath,
    `${JSON.stringify({ version: 1, projectRoot, commit, files: nextFiles }, null, 2)}\n`,
  );
  await rename(temporaryStatePath, statePath);

  console.log(`Synced ${projectPath} from main at ${commit} (${updated} updated, ${removed} removed).`);
  if (conflicts.length > 0) {
    console.warn('Skipped locally changed files; merge these manually if needed:');
    for (const relativePath of conflicts) console.error(`  ${relativePath}`);
  }
} finally {
  await rm(checkoutPath, { recursive: true, force: true });
}
