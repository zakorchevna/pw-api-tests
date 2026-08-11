import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('GET /v2/pet/{petId} — Find pet by ID', () => {
  const petId = Math.floor(Date.now() / 1000);

  test.beforeAll(async ({ request }) => {
    await request.post(ROUTES.pet.base, {
      data: { id: petId, name: `get-test-${petId}`, photoUrls: [], status: 'available' },
    });
  });

  test('should return pet by id', async ({ api }) => {
    const res = await api.get(ROUTES.pet.byId(petId));

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json.id).toBe(petId);
    expect(json.name).toBe(`get-test-${petId}`);
  });

  test('should return 404 for non-existent pet', async ({ api }) => {
    const res = await api.get(ROUTES.pet.byId(999999999999));

    expect(res.status()).toBe(404);
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.pet.byId(petId));
  });
});
