import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('GET /v2/store/order/{orderId}', () => {
  const orderId = 1;

  test('should return order by id', async ({ api }) => {
    await api.post(ROUTES.store.order, {
      data: { id: orderId, petId: 1, quantity: 1, status: 'placed', complete: true },
    });

    const res = await api.get(ROUTES.store.orderById(orderId));

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json.id).toBe(orderId);
  });

  test('should return 404 for non-existent order', async ({ api }) => {
    const res = await api.get(ROUTES.store.orderById(99999));

    expect(res.status()).toBe(404);
  });
});
