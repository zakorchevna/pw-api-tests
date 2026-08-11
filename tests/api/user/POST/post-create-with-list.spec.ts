import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('POST /v2/user/createWithList', () => {
  const username1 = `pw-list-1-${Date.now()}`;
  const username2 = `pw-list-2-${Date.now()}`;

  test('should create users with a list', async ({ api }) => {
    const users = [
      { id: Date.now(), username: username1, firstName: 'A', lastName: 'B', email: 'a@b.com', password: 'p', phone: '1', userStatus: 1 },
      { id: Date.now() + 1, username: username2, firstName: 'C', lastName: 'D', email: 'c@d.com', password: 'p', phone: '2', userStatus: 1 },
    ];

    const res = await api.post(ROUTES.user.createWithList, { data: users });

    expect(res.status()).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.user.byUsername(username1));
    await request.delete(ROUTES.user.byUsername(username2));
  });
});
