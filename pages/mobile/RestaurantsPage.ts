import { Page, Locator } from "@playwright/test";

export class RestaurantsPage {
    readonly page: Page;

    readonly searchInput: Locator;
    readonly restaurantCards: Locator;

    readonly nextPageButton: Locator;
    readonly prevPageButton: Locator;
    readonly activePageButton: Locator;

    constructor(page: Page) {

        this.page = page;
        this.searchInput = page.locator('input[pinputtext]');
        this.restaurantCards = page.locator('div.restaurant_card_mobile_2');

        this.nextPageButton = page.locator('button[aria-label="Next Page"]');
        this.prevPageButton = page.locator('button[aria-label="Previous Page"]');
        this.activePageButton = page.locator('button.p-paginator-page-selected');
    }

    async goto(){
        await this.page.goto('/');
    }

    async searchRestaurant(name: string){
        await this.searchInput.fill(name);
        
    }

    async getRestaurantCount(): Promise<number>{
        return await this.restaurantCards.count()
    }

    async getRestaurantName(index: number): Promise<string> {
        return await this.restaurantCards
            .nth(index)
            .locator('div.name')
            .first()
            .innerText();
    }

    async clickBookButton(index: number) {
        await this.restaurantCards
            .nth(index)
            .locator('button.main_button_outlined')
            .click();
    }

    async waitForCards() {
        await this.restaurantCards.first().waitFor({ state: 'visible' });
    }
    async clickNextPage() {
        await this.nextPageButton.click();
    }

    async clickPrevPage() {
        await this.prevPageButton.click();
    }

    async getActivePage(): Promise<string> {
        return await this.activePageButton.innerText();
    }

    async isNextPageDisabled(): Promise<boolean> {
        return await this.nextPageButton.isDisabled();
    }

    async isPrevPageDisabled(): Promise<boolean> {
        return await this.prevPageButton.isDisabled();
    }
}