import {test, expect} from '../../../fixtures/ui.fixtures' ;

test.describe('Restaurants - Infinite Scroll @mobile', () => {

    test.beforeEach(async ({ modal, restaurantsPage}) => {
        await restaurantsPage.goto();
        await modal.closeIfVisible();
        await restaurantsPage.waitForCards();
    });

    test('should load 18 cards initially', async ({ restaurantsPage }) => {
        const count = await restaurantsPage.getRestaurantCount();
        expect(count).toBe(18);
    });

    test('should load more cards after scroll', async ({ page, restaurantsPage, modal }) => {
        const initialCount = await restaurantsPage.getRestaurantCount();
        await modal.closeIfVisible();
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