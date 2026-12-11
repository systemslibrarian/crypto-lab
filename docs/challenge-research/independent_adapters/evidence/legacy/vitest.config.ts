import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';
const here = (file: string) => fileURLToPath(new URL(file, import.meta.url));
export default defineConfig({
  test: {
    include: [here('./actual-adapters.test.ts')],
    environment: 'node',
    fileParallelism: false,
    testTimeout: 10000,
  },
});
