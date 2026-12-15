import type { SacredModel } from './models';

const ORIGINAL_IMAGE_MODULES = import.meta.glob(
  '../assets/images/original/model_*.*',
  { eager: true, import: 'default' }
) as Record<string, string>;

const ORIGINAL_IMAGES_BY_ID: Record<number, string> = Object.entries(
  ORIGINAL_IMAGE_MODULES
).reduce<Record<number, string>>((acc, [path, assetUrl]) => {
  const match = path.match(/model_(\d+)\./);
  if (match) {
    acc[Number(match[1])] = assetUrl;
  }
  return acc;
}, {});

export function getModelImage(model: SacredModel): string | null {
  return ORIGINAL_IMAGES_BY_ID[model.id] ?? null;
}
