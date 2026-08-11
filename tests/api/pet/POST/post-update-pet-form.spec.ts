import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('POST /v2/pet/{petId} — Update pet with form data', () => {
  const petId = Math.floor(Date.now() / 1000);

  test.beforeAll(async ({ request }) => {
    await request.post(ROUTES.pet.base, {
      data: { id: petId, name: `form-test-${petId}`, photoUrls: [], status: 'available' },
    });
  });

  test('should update pet name and status via form data', async ({ api }) => {
    const res = await api.post(ROUTES.pet.byId(petId), {
      form: { name: 'updated-name', status: 'sold' },
    });

    expect(res.status()).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.pet.byId(petId));
  });
});
