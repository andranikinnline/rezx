import { test, expect } from '@playwright/test';
import { RestaurantsPage } from '../../../pages/mobile/RestaurantsPage';
import { ModalComponent } from '../../../pages/mobile/components/ModalComponent';


test.describe('Restaurants - Infinite Scroll', () => {
    let restaurantsPage: RestaurantsPage;
    let modal: ModalComponent;

    test.beforeEach(async ({ page }) => {
        restaurantsPage = new RestaurantsPage(page);
        modal = new ModalComponent(page);
        await restaurantsPage.goto();
        await modal.close();
        await restaurantsPage.waitForCards();
    });

    test('should load 18 cards initially', async ({ page }) => {
        const count = await restaurantsPage.getRestaurantCount();
        expect(count).toBe(18);
    });

    test('should load more cards after scroll', async ({ page }) => {
        const initialCount = await restaurantsPage.getRestaurantCount();

        await restaurantsPage.restaurantCards.last().scrollIntoViewIfNeeded();

        await page.waitForFunction(
            (count) => document.querySelectorAll('div.restaurant_card_mobile_2').length > count,
            initialCount,
            { timeout: 10000 }
        );

        const newCount = await restaurantsPage.getRestaurantCount();
        expect(newCount).toBeGreaterThan(initialCount);
    });

})