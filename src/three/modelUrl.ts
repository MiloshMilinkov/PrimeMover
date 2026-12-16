import type { BodyType, Quality } from '../state/viewer';

export const modelUrl = (body: BodyType, quality: Quality) =>
  `/models/body-${body === 'male' ? '' : 'female-'}${quality}.glb`;
