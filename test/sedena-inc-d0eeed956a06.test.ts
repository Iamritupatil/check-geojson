import { describe, expect, it } from 'vitest';
import { HintError, scavenge } from '../lib';

describe('scavenge', () => {
  it('throws HintError when FeatureCollection lacks a features array', () => {
    expect(() => scavenge('{"type":"FeatureCollection"}')).toThrow(HintError);
  });
});
