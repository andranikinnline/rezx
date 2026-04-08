import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import pagedInfoSchema from '../../../utils/api/schemas/common/pagedInfo.schema.json';
import validationErrorsSchema from '../../../utils/api/schemas/common/validationErrors.schema.json';
import baseResponseSchema from '../../../utils/api/schemas/common/baseResponse.schema.json';
import workingDaySchema from '../../../utils/api/schemas/mobile/branchcardworkingday.get-by-id.schema.json';

const ajv = new Ajv();
ajv.addSchema(pagedInfoSchema);
ajv.addSchema(validationErrorsSchema);
ajv.addSchema(baseResponseSchema);
const validate = ajv.compile(workingDaySchema);

const API_URL = process.env.API_URL;

test.describe('BranchCard Working Day Get By Id API', () => {
  test('GET /api/branchcardworkingday/get-by-id returns valid schema', async ({ request }) => {
    const response = await request.get(`${API_URL}/api/branchcardworkingday/get-by-id`, {
      params: { id: 17 }
    });

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.isSuccess).toBe(true);
    expect(data.status).toBe(0);
    expect(data.value.branchCardId).toBeDefined();
    expect(data.value.weekDays.length).toBeGreaterThan(0);

    const isValid = validate(data);
    expect(isValid, JSON.stringify(validate.errors)).toBe(true);
  });
});