import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('PUT /v2/user/{username}', () => {
  const username = `pw-putuser-${Date.now()}`;

  test.beforeAll(async ({ request }) => {
    await request.post(ROUTES.user.base, {
      data: { id: Date.now(), username, firstName: 'Old', lastName: 'Name', email: 'o@n.com', password: 'p', phone: '1', userStatus: 1 },
    });
  });

  test('should update user', async ({ api }) => {
    const res = await api.put(ROUTES.user.byUsername(username), {
      data: { id: Date.now(), username, firstName: 'New', lastName: 'Name', email: 'n@n.com', password: 'p', phone: '2', userStatus: 1 },
    });

    expect(res.status()).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.user.byUsername(username));
  });
});
