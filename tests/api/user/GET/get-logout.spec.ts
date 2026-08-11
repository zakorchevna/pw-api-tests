import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('GET /v2/user/logout', () => {
  test('should logout user', async ({ api }) => {
    const res = await api.get(ROUTES.user.logout);

    expect(res.status()).toBe(200);
  });
});
