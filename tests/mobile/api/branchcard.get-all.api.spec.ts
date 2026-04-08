import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import pagedInfoSchema from '../../../utils/api/schemas/common/pagedInfo.schema.json';
import validationErrorsSchema from '../../../utils/api/schemas/common/validationErrors.schema.json';
import baseResponseSchema from '../../../utils/api/schemas/common/baseResponse.schema.json';
import branchCardGetAllSchema from '../../../utils/api/schemas/mobile/branchcard.get-all.schema.json';

const ajv = new Ajv();
ajv.addSchema(pagedInfoSchema);
ajv.addSchema(validationErrorsSchema);
ajv.addSchema(baseResponseSchema);
const validate = ajv.compile(branchCardGetAllSchema);

const API_URL = process.env.API_URL;

test.describe('BranchCard Get All API', () => {
  test('GET /api/branchcard/get-all returns valid schema', async ({ request }) => {
    const response = await request.get(`${API_URL}/api/branchcard/get-all`, {
      params: {
        isVisible: true,
        skip: 1,
        take: 18
      }
    });

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.isSuccess).toBe(true);
    expect(data.status).toBe(0);
    expect(data.value.length).toBeGreaterThan(0);
    expect(data.pagedInfo).toBeDefined();

    const isValid = validate(data);
    expect(isValid, JSON.stringify(validate.errors)).toBe(true);
  });
});