import { describe, expect, it } from 'vitest';
import { getMotionClass } from './transitions';
import { getClientEnv } from '../env';

describe('Frontend utilities (Unit)', () => {
  it('returns empty string for none motion preset', () => {
    expect(getMotionClass('none')).toBe('');
  });

  it('resolves default public API base path', () => {
    const env = getClientEnv();
    expect(env.NEXT_PUBLIC_API_BASE_PATH).toBe('/api/v1');
  });
});
