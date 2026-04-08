import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import pagedInfoSchema from '../../../utils/api/schemas/common/pagedInfo.schema.json';
import validationErrorsSchema from '../../../utils/api/schemas/common/validationErrors.schema.json';
import baseResponseSchema from '../../../utils/api/schemas/common/baseResponse.schema.json';
import featureTranslationsSchema from '../../../utils/api/schemas/common/featureTranslations.schema.json';
import branchCardTranslationsSchema from '../../../utils/api/schemas/common/branchCardTranslations.schema.json';
import branchCardFeaturesSchema from '../../../utils/api/schemas/common/branchCardFeatures.schema.json';
import branchCardGetByIdSchema from '../../../utils/api/schemas/mobile/branchcard.get-by-id.schema.json';

const ajv = new Ajv();
ajv.addSchema(pagedInfoSchema);
ajv.addSchema(validationErrorsSchema);
ajv.addSchema(baseResponseSchema);
ajv.addSchema(featureTranslationsSchema);
ajv.addSchema(branchCardTranslationsSchema);
ajv.addSchema(branchCardFeaturesSchema);
const validate = ajv.compile(branchCardGetByIdSchema);

const API_URL = process.env.API_URL;

test.describe('BranchCard Get By Id API', () => {
  test('GET /api/branchcard/get-by-id returns valid schema', async ({ request }) => {
    const response = await request.get(`${API_URL}/api/branchcard/get-by-id`, {
      params: { id: 17 }
    });

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.isSuccess).toBe(true);
    expect(data.status).toBe(0);
    expect(data.value.id).toBe(17);
    expect(data.value.features.length).toBeGreaterThan(0);
    expect(data.value.translations.length).toBeGreaterThan(0);

    const isValid = validate(data);
    expect(isValid, JSON.stringify(validate.errors)).toBe(true);
  });
});