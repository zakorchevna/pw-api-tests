import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('DELETE /v2/user/{username}', () => {
  const username = `pw-deluser-${Date.now()}`;

  test.beforeAll(async ({ request }) => {
    await request.post(ROUTES.user.base, {
      data: { id: Date.now(), username, firstName: 'Del', lastName: 'User', email: 'd@u.com', password: 'p', phone: '1', userStatus: 1 },
    });
  });

  test('should delete user by username', async ({ api }) => {
    const res = await api.delete(ROUTES.user.byUsername(username));

    expect(res.status()).toBe(200);
  });

  test('should return 404 for non-existent user', async ({ api }) => {
    const res = await api.delete(ROUTES.user.byUsername('non-existent-user-del-999'));

    expect(res.status()).toBe(404);
  });
});
