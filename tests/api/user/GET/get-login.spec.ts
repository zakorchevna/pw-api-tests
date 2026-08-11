import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('GET /v2/user/login', () => {
  test('should login user', async ({ api }) => {
    const res = await api.get(ROUTES.user.login, {
      params: { username: 'test', password: 'abc123' },
    });

    expect(res.status()).toBe(200);
  });
});
