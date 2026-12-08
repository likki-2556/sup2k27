import { readFile, readdir, unlink, stat } from 'node:fs/promises';
import { basename, resolve, sep } from 'node:path';

export const ARCHIVED_MODELS = ['crimson-flight.glb', 'dragon.glb', 'ryu-original.glb', 'ryu-rigged.glb'];

async function runtimeText(directory) {
  let text = '';
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) text += await runtimeText(path);
    else if (/\.(?:[cm]?[jt]sx?|css|scss|html|svg|json|xml)$/.test(entry.name)) text += await readFile(path, 'utf8');
  }
  return text;
}

/** Reversible build-output exclusion only; never delete repository source assets. */
export async function excludeArchivedModels(output = 'dist', source = 'src') {
  if (process.env.INCLUDE_ARCHIVED_ASSETS === 'true') return 0;
  const runtime = await runtimeText(resolve(source));
  const root = resolve(output);
  let bytes = 0;
  for (const name of ARCHIVED_MODELS) {
    if (runtime.includes(`models/${name}`) || ["'", '"', '`'].some(quote => runtime.includes(quote + name))) {
      throw new Error(`Archived model has a runtime reference: ${name}`);
    }
    const path = resolve(root, 'models', name);
    if (!path.startsWith(root + sep)) throw new Error('Build asset escaped the output directory');
    try { bytes += (await stat(path)).size; await unlink(path); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  return bytes;
}
// This list is explicitly audited. Keep dynamic gallery, transition, and
// contact-card assets out of it, even when their full names are absent from source.
export async function excludeArchivedPublicAssets(output = 'dist', source = 'src') {
  if (process.env.INCLUDE_ARCHIVED_ASSETS === 'true') return { count: 0, bytes: 0 };
  const names = JSON.parse(await readFile(new URL('./archived-public-assets.json', import.meta.url), 'utf8'));
  const root = resolve(output);
  const runtime = (await runtimeText(resolve(source)) + await runtimeText(root)).toLowerCase();
  const removable = names.filter(name => !runtime.includes(basename(name).toLowerCase()));
  removable.push('.DS_Store');
  let count = 0, bytes = 0;
  for (const name of removable) {
    const path = resolve(root, name);
    if (!path.startsWith(root + sep)) throw new Error('Build asset escaped the output directory');
    try {
      const size = (await stat(path)).size;
      await unlink(path);
      bytes += size;
      count++;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  return { count, bytes };
}

if (process.argv[1]?.endsWith('production-assets.mjs')) {
  console.log(`Excluded ${await excludeArchivedModels()} archived model bytes from the build; source files preserved.`);
  const { count, bytes } = await excludeArchivedPublicAssets();
  console.log(`Excluded ${count} unused public files (${bytes} bytes) from the build.`);
}
