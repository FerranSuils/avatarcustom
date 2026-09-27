import { API_BASE } from '@/config/styles';

export type CustomApiUrlOptions = {
  seed?: string;
  /** Hex color without a leading `#`, e.g. `b6e3f4`. */
  backgroundColor?: string;
  size?: number;
  format?: 'svg' | 'png' | 'json';
};

/**
 * Builds a URL for a Suils style (suils, anime, kawaii, ...). Styles are driven
 * purely by a seed, plus an optional size and background colour.
 */
export default function getCustomApiUrl(
  styleName: string,
  { seed, backgroundColor, size, format = 'svg' }: CustomApiUrlOptions = {},
): string {
  const params = new URLSearchParams();

  if (seed) {
    params.set('seed', seed);
  }

  if (backgroundColor) {
    params.set('backgroundColor', backgroundColor);
  }

  if (size) {
    params.set('size', String(size));
  }

  const qs = params.toString();

  return `${API_BASE}/${styleName}/${format}${qs ? `?${qs}` : ''}`;
}
