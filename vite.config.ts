/// <reference types="vitest/config" />
import { appendFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const notices = 'third-party-licenses.txt';

/** Vite collects JS licences. Include CSS, fonts and embedded code separately. */
function assetNotices(): Plugin {
  return {
    name: 'asset-notices',
    apply: 'build',
    writeBundle({ dir }) {
      if (!dir) return;
      const files = [
        ['Schibsted Grotesk', '@fontsource-variable/schibsted-grotesk/LICENSE'],
        ['Newsreader', '@fontsource-variable/newsreader/LICENSE'],
        ['Tailwind CSS', 'tailwindcss/LICENSE'],
        ['Meshoptimizer decoder', 'meshoptimizer/LICENSE.md'],
      ];
      // Fiber 9.8.2 omits its LICENSE file. Its upstream MIT notice is identical to
      // the Poimandres notice for react-use-measure in this same output file.
      const fiber = '## @react-three/fiber\n\nCopyright (c) 2019-2025 Poimandres\n' +
        'The MIT permission and warranty terms under react-use-measure above apply in full.\n' +
        'https://github.com/pmndrs/react-three-fiber/blob/master/LICENSE';
      const extra = files.map(([name, file]) => `## ${name}\n\n${readFileSync(join('node_modules', file), 'utf8')}`);
      appendFileSync(join(dir, notices), '\n\n' + [fiber, ...extra].join('\n\n') + '\n');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), assetNotices()],
  build: {
    target: 'es2022',
    license: { fileName: notices },
    chunkSizeWarningLimit: 1500,
  },
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
});
