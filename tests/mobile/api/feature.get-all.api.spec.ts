import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import pagedInfoSchema from '../../../utils/api/schemas/common/pagedInfo.schema.json';
import validationErrorsSchema from '../../../utils/api/schemas/common/validationErrors.schema.json';
import baseResponseSchema from '../../../utils/api/schemas/common/baseResponse.schema.json';
import featureTranslationsSchema from '../../../utils/api/schemas/common/featureTranslations.schema.json';
import featureGetAllSchema from '../../../utils/api/schemas/mobile/feature.get-all.schema.json';

const ajv = new Ajv();
ajv.addSchema(pagedInfoSchema);
ajv.addSchema(validationErrorsSchema);
ajv.addSchema(baseResponseSchema);
ajv.addSchema(featureTranslationsSchema);
const validate = ajv.compile(featureGetAllSchema);

const API_URL = process.env.API_URL;

test.describe('Feature Get All API', () => {
  test('GET /api/feature/get-all returns valid schema', async ({ request }) => {
    const response = await request.get(`${API_URL}/api/feature/get-all`);

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.isSuccess).toBe(true);
    expect(data.status).toBe(0);
    expect(data.value.length).toBeGreaterThan(0);

    const isValid = validate(data);
    expect(isValid, JSON.stringify(validate.errors)).toBe(true);
  });
});