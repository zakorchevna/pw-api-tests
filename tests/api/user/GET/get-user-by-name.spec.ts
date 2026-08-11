import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('GET /v2/user/{username}', () => {
  const username = `pw-getuser-${Date.now()}`;

  test.beforeAll(async ({ request }) => {
    await request.post(ROUTES.user.base, {
      data: { id: Date.now(), username, firstName: 'Get', lastName: 'User', email: 'g@u.com', password: 'p', phone: '1', userStatus: 1 },
    });
  });

  test('should return user by username', async ({ api }) => {
    const res = await api.get(ROUTES.user.byUsername(username));

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json.username).toBe(username);
  });

  test('should return 404 for non-existent user', async ({ api }) => {
    const res = await api.get(ROUTES.user.byUsername('non-existent-user-999'));

    expect(res.status()).toBe(404);
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.user.byUsername(username));
  });
});
