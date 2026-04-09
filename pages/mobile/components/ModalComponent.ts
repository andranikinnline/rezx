import { Page, Locator } from '@playwright/test';

export class ModalComponent {
  readonly page: Page;
  readonly downloadModal: Locator;
  readonly closeModalButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.downloadModal = page.locator('div.p-dialog-content');
        this.closeModalButton = page.locator('i.pi-times');
    }

    async isVisible(): Promise<boolean> {
    try {
        await this.downloadModal.waitFor({ state: 'visible', timeout: 5000 });
        return true;
    } catch {
        return false;
    }
    }

    async close() {
        await this.closeModalButton.waitFor({ state: 'visible' });
        await this.closeModalButton.click();
        await this.downloadModal.waitFor({state: 'hidden'});
    }

    async closeIfVisible() {
        const visible = await this.isVisible();
        if (visible) {
            await this.close();
        }
    }
}