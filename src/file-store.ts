import { mkdir, rm } from 'fs/promises';
import { join } from 'path';
import { PromptRegistry, PromptTemplate, FileStore, MemoryStore, MultiStore } from '@hazeljs/prompts';

const dataDir = join(__dirname, '..', 'prompts-data');
const libraryPath = join(dataDir, 'library.json');

async function main() {
  await mkdir(dataDir, { recursive: true });

  PromptRegistry.clear();
  PromptRegistry.configure([
    new MultiStore([
      new MemoryStore(),
      new FileStore({ filePath: libraryPath, pretty: true }),
    ]),
  ]);

  PromptRegistry.override(
    'app:file:example',
    new PromptTemplate('Persisted prompt v{x}.', {
      name: 'file example',
      version: '1.0.0',
    })
  );

  await PromptRegistry.save('app:file:example');
  console.log('Wrote prompts to', libraryPath);

  PromptRegistry.clear();
  PromptRegistry.configure([new FileStore({ filePath: libraryPath, pretty: true })]);
  await PromptRegistry.loadAll(true);

  const loaded = PromptRegistry.get<{ x: string }>('app:file:example');
  console.log(loaded.render({ x: '1' }));

  // await rm(dataDir, { recursive: true, force: true });
  // console.log('Cleaned up prompts-data/');
}

main().catch(console.error);
