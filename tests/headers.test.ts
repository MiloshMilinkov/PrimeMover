import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('allows the pre-paint preferences script and model decoder under the production policy', () => {
  const html = readFileSync('index.html', 'utf8').replaceAll('\r\n', '\n');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  expect(script).toBeTruthy();
  const hash = createHash('sha256').update(script!).digest('base64');
  const headers = readFileSync('public/_headers', 'utf8');
  const policy = headers.match(/script-src [^;]+/)?.[0];
  expect(policy).toContain(`'sha256-${hash}'`);
  expect(policy).toContain("'wasm-unsafe-eval'");
  expect(policy).not.toContain("'unsafe-inline'");
});
