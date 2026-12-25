import { mkdir, writeFile } from 'node:fs/promises';
import { renderHelloWorld } from '../src/index.js';

await mkdir(new URL('../dist/', import.meta.url), { recursive: true });
await writeFile(new URL('../dist/index.html', import.meta.url), renderHelloWorld());
