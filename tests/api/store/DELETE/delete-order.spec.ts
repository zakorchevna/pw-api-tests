import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('DELETE /v2/store/order/{orderId}', () => {
  const orderId = 2;

  test.beforeAll(async ({ request }) => {
    await request.post(ROUTES.store.order, {
      data: { id: orderId, petId: 1, quantity: 1, status: 'placed', complete: true },
    });
  });

  test('should delete an order by id', async ({ api }) => {
    const res = await api.delete(ROUTES.store.orderById(orderId));

    expect(res.status()).toBe(200);
  });

  test('should return 404 for non-existent order', async ({ api }) => {
    const res = await api.delete(ROUTES.store.orderById(99999));

    expect(res.status()).toBe(404);
  });
});
