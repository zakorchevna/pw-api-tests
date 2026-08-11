import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';
import orderPayload from '../../data/order-payload.json';

test.describe('POST /v2/store/order — Place an order', () => {
  const orderId = Math.floor(Date.now() / 1000) % 10 + 1;

  test('should place a new order', async ({ api }) => {
    const body = { ...orderPayload, id: orderId, petId: orderId };

    const res = await api.post(ROUTES.store.order, { data: body });

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json.id).toBe(orderId);
    expect(json.status).toBe('placed');
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.store.orderById(orderId));
  });
});
