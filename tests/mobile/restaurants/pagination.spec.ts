import { test, expect } from '@playwright/test';
import { RestaurantsPage } from '../../../pages/mobile/RestaurantsPage';
import { ModalComponent } from '../../../pages/mobile/components/ModalComponent';

test.describe('Restaurants - Pagination', () => {
  let restaurantsPage: RestaurantsPage;
  let modal: ModalComponent;

  test.beforeEach(async ({ page }) => {
    restaurantsPage = new RestaurantsPage(page);
    modal = new ModalComponent(page);
    await restaurantsPage.goto();
    await modal.close();
    await restaurantsPage.waitForCards();
  });

  test('should load cards on first page', async () => {
    const count = await restaurantsPage.getRestaurantCount();
    expect(count).toBe(18);
  });

  test('should load new cards after clicking next page', async () => {
    const firstCardBefore = await restaurantsPage.getRestaurantName(0);
    
    await restaurantsPage.clickNextPage();
    await restaurantsPage.waitForCards();

    const firstCardAfter = await restaurantsPage.getRestaurantName(0);
    expect(firstCardAfter).not.toBe(firstCardBefore);
  });

  test('should return to first page after clicking prev', async () => {
    const firstCardBefore = await restaurantsPage.getRestaurantName(0);

    await restaurantsPage.clickNextPage();
    await restaurantsPage.waitForCards();
    await restaurantsPage.clickPrevPage();
    await restaurantsPage.waitForCards();

    const firstCardAfter = await restaurantsPage.getRestaurantName(0);
    expect(firstCardAfter).toBe(firstCardBefore);
  });

});