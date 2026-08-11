import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';

test.describe('POST /v2/user/createWithArray', () => {
  const username = `pw-array-${Date.now()}`;

  test('should create users with an array', async ({ api }) => {
    const users = [
      { id: Date.now(), username, firstName: 'Arr', lastName: 'User', email: 'arr@test.com', password: 'p', phone: '1', userStatus: 1 },
    ];

    const res = await api.post(ROUTES.user.createWithArray, { data: users });

    expect(res.status()).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.user.byUsername(username));
  });
});
