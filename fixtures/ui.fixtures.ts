import {test as base, Browser, Page} from '@playwright/test';

import { RestaurantsPage } from '../pages/mobile/RestaurantsPage';
import { ModalComponent } from '../pages/mobile/components/ModalComponent';

type UiFixtures = {
    restaurantsPage: RestaurantsPage;
    modal: ModalComponent;
};


export const test = base.extend<UiFixtures>({
  
  restaurantsPage: async ({ page }, use) => {
    const restaurantsPage = new RestaurantsPage(page);
    await use(restaurantsPage);
  },

  modal: async ({ page }, use) => {
    const modal = new ModalComponent(page);
    await use(modal);
  },
});

export {expect} from '@playwright/test';