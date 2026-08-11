import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('GET /v2/pet/findByStatus', () => {
  test('should return pets with status=available', async ({ api }) => {
    const res = await api.get(ROUTES.pet.findByStatus, { params: { status: 'available' } });

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(Array.isArray(json)).toBe(true);
  });

  test('should return pets with status=sold', async ({ api }) => {
    const res = await api.get(ROUTES.pet.findByStatus, { params: { status: 'sold' } });

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(Array.isArray(json)).toBe(true);
  });

  test('should return pets with status=pending', async ({ api }) => {
    const res = await api.get(ROUTES.pet.findByStatus, { params: { status: 'pending' } });

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(Array.isArray(json)).toBe(true);
  });
});
