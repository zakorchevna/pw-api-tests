import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';
import userPayload from '../../data/user-payload.json';

test.describe('POST /v2/user — Create user', () => {
  const username = `pw-user-${Date.now()}`;

  test('should create a new user', async ({ api }) => {
    const body = { ...userPayload, id: Date.now(), username };

    const res = await api.post(ROUTES.user.base, { data: body });

    expect(res.status()).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.user.byUsername(username));
  });
});
