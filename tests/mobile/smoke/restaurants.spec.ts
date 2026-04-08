import {test, expect} from '@playwright/test';
import { RestaurantsPage } from '../../../pages/mobile/RestaurantsPage';
import { ModalComponent } from '../../../pages/mobile/components/ModalComponent';


test.describe('Home page', () =>{
    
    let restaurantsPage: RestaurantsPage;
    let modal: ModalComponent;

    test.beforeEach(async ({ page }) => {
        restaurantsPage = new RestaurantsPage(page);
        modal = new ModalComponent(page);
        await restaurantsPage.goto();
        await restaurantsPage.waitForCards();
    });

    test( 'should show download modal on page load', async ({ page }) => {
        expect(await modal.isVisible()).toBeTruthy();
    })

    test('should close download modal', async () => {
        await modal.close(); 
        expect (await modal.isVisible()).toBeFalsy();
    } )

    test('should display restaurant cards', async () => {
        await modal.close(); 
        const count = await restaurantsPage.getRestaurantCount();
        expect(count).toBeGreaterThan(0);
    })
});