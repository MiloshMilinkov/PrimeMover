import { expect, it } from 'vitest';
import { BASE_FOV, fitPreset, PRESETS, TARGET_Y } from '../src/three/camera';

it('keeps the original framing when there is room', () => {
  expect(fitPreset('front', 1000, 100)).toEqual(PRESETS.front);
});

it('keeps the feet in the visible area at phone height for all three views', () => {
  const [height, covered] = [812, 226];
  for (const preset of ['front', 'back', 'side'] as const) {
    const [x, , z] = fitPreset(preset, height, covered);
    const halfHeight = Math.hypot(x, z) * Math.tan((BASE_FOV * Math.PI) / 360) * (height - covered) / height;
    expect(halfHeight).toBeGreaterThan(TARGET_Y);
    expect(Math.sign(x)).toEqual(Math.sign(PRESETS[preset][0]));
    expect(Math.sign(z)).toEqual(Math.sign(PRESETS[preset][2]));
  }
});
