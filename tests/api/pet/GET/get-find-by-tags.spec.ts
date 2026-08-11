import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('GET /v2/pet/findByTags (deprecated)', () => {
  test('should return pets by tag', async ({ api }) => {
    const res = await api.get(ROUTES.pet.findByTags, { params: { tags: 'tag1' } });

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(Array.isArray(json)).toBe(true);
  });
});
