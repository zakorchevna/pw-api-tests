import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('DELETE /v2/pet/{petId}', () => {
  const petId = Math.floor(Date.now() / 1000);

  test.beforeAll(async ({ request }) => {
    await request.post(ROUTES.pet.base, {
      data: { id: petId, name: `delete-test-${petId}`, photoUrls: [], status: 'available' },
    });
  });

  test('should delete a pet by id', async ({ api }) => {
    const res = await api.delete(ROUTES.pet.byId(petId));

    expect(res.status()).toBe(200);
  });

  test('should return 404 when deleting non-existent pet', async ({ api }) => {
    const res = await api.delete(ROUTES.pet.byId(999999999999));

    expect(res.status()).toBe(404);
  });
});
