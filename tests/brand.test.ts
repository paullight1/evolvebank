import assert from 'node:assert/strict';
import test from 'node:test';
import { portalBrand } from '../packages/banking/brand.js';

test('partner identity defaults and allowlisted public settings', () => {
  assert.deepEqual(portalBrand({}), { name: 'Evolve Bank', monogram: 'EV', accent: '#087443' });
  assert.deepEqual(portalBrand({ BRAND_NAME: 'Harbor Finance', BRAND_MONOGRAM: 'hf', BRAND_ACCENT: '#26478A', DATABASE_URL: 'private' }),
    { name: 'Harbor Finance', monogram: 'HF', accent: '#26478A' });
  for (const invalid of [{ BRAND_NAME: ' ' }, { BRAND_ACCENT: '#eee' }, { BRAND_ACCENT: '#ffffff' }, { BRAND_MONOGRAM: '<x>' }]) {
    assert.throws(() => portalBrand(invalid));
  }
});
