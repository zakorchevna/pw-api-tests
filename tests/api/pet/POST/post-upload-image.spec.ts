import { test, expect } from '../../fixtures';
import { ROUTES } from '../../client/routes';
import path from 'path';
import fs from 'fs';

test.describe('POST /v2/pet/{petId}/uploadImage', () => {
  const petId = Math.floor(Date.now() / 1000);

  test.beforeAll(async ({ request }) => {
    await request.post(ROUTES.pet.base, {
      data: { id: petId, name: `upload-test-${petId}`, photoUrls: [], status: 'available' },
    });
  });

  test('should upload an image for a pet', async ({ api }) => {
    const imagePath = path.resolve(__dirname, '../../data/files/pet_image.png');
    const buffer = fs.readFileSync(imagePath);

    const res = await api.post(ROUTES.pet.uploadImage(petId), {
      multipart: {
        additionalMetadata: 'test image',
        file: { name: 'pet_image.png', mimeType: 'image/png', buffer },
      },
    });

    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json.code).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await request.delete(ROUTES.pet.byId(petId));
  });
});
