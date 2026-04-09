import {test, expect} from '../../../fixtures/ui.fixtures' ;

test.describe('Restaurants - Pagination', () => {

  test.beforeEach(async ({ restaurantsPage, modal  }) => {
    await restaurantsPage.goto();
    await modal.close();
    await restaurantsPage.waitForCards();
  });

  test('should load cards on first page', async ({restaurantsPage}) => {
    const count = await restaurantsPage.getRestaurantCount();
    expect(count).toBe(18);
  });

  test('should load new cards after clicking next page', async ({restaurantsPage, modal}) => {
    const firstCardBefore = await restaurantsPage.getRestaurantName(0);
    await modal.closeIfVisible();
    await restaurantsPage.clickNextPage();
    await restaurantsPage.waitForCards();

    const firstCardAfter = await restaurantsPage.getRestaurantName(0);
    expect(firstCardAfter).not.toBe(firstCardBefore);
  });

  test('should return to first page after clicking prev', async ({restaurantsPage, modal}) => {
    const firstCardBefore = await restaurantsPage.getRestaurantName(0);
    await modal.closeIfVisible();
    await restaurantsPage.clickNextPage();
    await restaurantsPage.waitForCards();
    await restaurantsPage.clickPrevPage();
    await restaurantsPage.waitForCards();

    const firstCardAfter = await restaurantsPage.getRestaurantName(0);
    expect(firstCardAfter).toBe(firstCardBefore);
  });

});