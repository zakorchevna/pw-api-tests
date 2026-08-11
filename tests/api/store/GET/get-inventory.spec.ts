import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('GET /v2/store/inventory', () => {
  test('should return inventory map', async ({ api }) => {
    const res = await api.get(ROUTES.store.inventory);

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(typeof json).toBe('object');
  });
});
