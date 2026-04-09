import {test, expect} from '../../../fixtures/ui.fixtures'


test.describe('Home page', () =>{

    test.beforeEach(async ({ page, restaurantsPage }) => {
        await restaurantsPage.goto();
        await restaurantsPage.waitForCards();

    });

    test( 'should show download modal on page load', async ({ modal }) => {
        expect(await modal.isVisible()).toBeTruthy();
    })

    test('should close download modal', async ({modal}) => {
        await modal.close(); 
        expect (await modal.isVisible()).toBeFalsy();
    } )

    test('should display restaurant cards', async ({modal, restaurantsPage}) => {
        await modal.closeIfVisible();
        const count = await restaurantsPage.getRestaurantCount();
        expect(count).toBeGreaterThan(0);
    })
});