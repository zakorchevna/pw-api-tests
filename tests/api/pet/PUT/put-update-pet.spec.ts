import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('PUT /v2/pet — Update an existing pet', () => {
  const petId = Math.floor(Date.now() / 1000);

  test.beforeAll(async ({ request }) => {
    await request.post(ROUTES.pet.base, {
      data: { id: petId, name: `put-test-${petId}`, photoUrls: [], status: 'available' },
    });
  });

  test('should update pet name and status', async ({ api }) => {
    const res = await api.put(ROUTES.pet.base, {
      data: { id: petId, name: 'updated-pet', photoUrls: [], status: 'sold' },
    });

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json.name).toBe('updated-pet');
    expect(json.status).toBe('sold');
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.pet.byId(petId));
  });
});
