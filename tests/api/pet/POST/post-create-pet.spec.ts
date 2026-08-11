import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';
import petPayload from '../../data/pet-payload.json';

test.describe('POST /v2/pet — Add a new pet', () => {
  const petId = Math.floor(Date.now() / 1000);

  test('should create a new pet', async ({ api }) => {
    const body = { ...petPayload, id: petId, name: `pw-pet-${petId}` };

    const res = await api.post(ROUTES.pet.base, { data: body });
    expect(res.status()).toBe(200);

    const json = await res.json();
    expect(json.id).toBe(petId);
    expect(json.name).toBe(body.name);
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.pet.byId(petId));
  });
});
