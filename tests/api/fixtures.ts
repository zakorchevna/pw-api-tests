import { test as base } from '@playwright/test';
import { HttpClient } from './client/http-client';

export { expect } from '@playwright/test';

export const test = base.extend<{ api: HttpClient }>({
  api: async ({ request }, use) => {
    await use(new HttpClient(request));
  },
});
