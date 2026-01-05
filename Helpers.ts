import { Page } from "@playwright/test";

export class Helpers {
    page: Page;

    constructor(page: Page)
    {
       this.page = page;
    }

    async click(element: string) {
        await this.page.locator(element).click();
    }

    async launchUrl(url: string) {
        await this.page.goto(url, {waitUntil: 'load'});
    }

    async enterText(element: string, value: string) {
        await this.page.locator(element).fill(value);
    }

    async waitForDisplayed(element: string) {
        await this.page.locator(element).waitFor({state: 'visible', timeout: 10000});
    }

    async isDisplayed(element: string) {
        await this.page.locator(element).isVisible({timeout: 10000});
    }

    async getText(element: string) {
        return await this.page.locator(element).textContent();
    }
}