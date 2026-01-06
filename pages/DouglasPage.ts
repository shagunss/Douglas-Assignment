import { Page } from "playwright/test";
import { Helpers } from "../Helpers";

export class DouglasPage extends Helpers {

    acceptAllButton: string = `button[data-testid*='accept-all']`;
    searchBox: string = "//input[contains(@name, 'search')]";
    userIcon: string = "//span[@data-testid='header-component-item--account']";
    firstNameTextBox: string = "input[name='firstName']";
    lastNameTextBox: string = "input[name='lastName']";
    dobTextBox: string = "input[name='dateOfBirth']";
    emailTextBox: string = "//div[contains(@class, 'registration__email')]//input";
    passwordTextBox: string = "//div[contains(@class, 'registration__password')]//input";
    newsletterCheckbox: string = "#newsletter-subscription";
    registerButton: string = "button[class*='registration']";
    welcomeMessage: string = "h2[class*='profile']";
    completeRegistrationButton: string = "a[class*='button']";
    homePageWelcomeMessage: string = "//div[@data-testid='tier-status']/p";
    loginEmailTextBox: string = "//div[contains(@class, 'login__email')]//input";
    loginPasswordTextBox: string = "//div[contains(@class, 'login__password')]//input";
    loginButton: string = "button[class*='login']";
    alertMessageNotification: string = "[data-testid='alert-message']";
    logoutButton: string = "button[class*='logout']";
    addToCartButton: string = "button[data-testid='add-to-cart-button']";
    shoppingCartCheckoutButton: string = "button[class*='add-cart-modal__button--primary']";
    productBrand: string = ".product-brand-info__title";
    checkoutButton: string = "button[data-testid='next-step-button']";
    productLink: string = "a[data-testid='details-link']";
    clearAllFiltersButton: string = "//button[text()='Alle Filter löschen']";
    productBrandName: string = "[class*='top-brand']";
    closeButton: string = '[data-testid="close-button"]';

    constructor(page: Page) {
        super(page);
    }

    category(name: string) {
        return `//li[@class="navigation-main-entry"]/a[text()="${name}"]`;
    }

    filter(name: string) {
        return `//button[normalize-space()='${name}']`;
    }

    filterCheckbox(filterName: string) {
        return `//input[@type='checkbox' and @id='${filterName}']`;
    }

    selectedFilter(filterName: string) {
        return `//button[contains(@class, 'selected') and normalize-space()='${filterName}']`;
    }

    genderRadioButton(gender: string) {
        return `input[value='${gender}']`;
    }

    async navigateToDouglas() {
        await this.launchUrl(`https://www.douglas.de/de`);
        await this.click(this.acceptAllButton);     // accept cookies
    }

    async navigateToCategory(categoryName: string) {
        await this.click(this.category(categoryName));
    }

    async applyFilter(filterName: string, subFilterName: string) {
        await this.click(this.filter(filterName));
        try {
            await this.enterText(this.searchBox, subFilterName);
        } catch (e) {
            console.log('search box is not displayed');
        }
        await this.click(this.filterCheckbox(subFilterName));
        await this.click(this.closeButton);
        await this.waitForDisplayed(this.selectedFilter(subFilterName));
    }

    async filterPerfumes(actions: string, brand: string, productType: string, forWhom: string) {
        await this.applyFilter("Aktionen", actions);
        await this.applyFilter("Marke", brand);
        await this.applyFilter("Produktart", productType);
        await this.applyFilter("Für Wen", forWhom);
    }

    async navigateToLoginPage() {
        await this.click(this.userIcon);
    }

    async registerUser(firstName: string, lastName: string, dob: string, gender: string, password: string) {
        let emailId = (Math.random()+1).toString(36).substring(7) + "@gmail.com";
        await this.enterRegistrationDetails(firstName, lastName, dob, gender, emailId, password);
        await this.clickOnRegisterButton();
    }

    async enterRegistrationDetails(firstName: string, lastName: string, dob: string, gender: string, emailId: string, password: string) {
        await this.enterText(this.firstNameTextBox, firstName);
        await this.enterText(this.lastNameTextBox, lastName);
        await this.enterText(this.dobTextBox, dob);
        await this.click(this.genderRadioButton(gender));
        await this.enterText(this.emailTextBox, emailId);
        await this.enterText(this.passwordTextBox, password);
        await this.click(this.newsletterCheckbox);
    }

    async clickOnRegisterButton() {
        await this.click(this.registerButton);
    }

    async getWelcomeMessage() {
        return await this.getText(this.welcomeMessage);
    }

    async clickOnCompleteRegistrationButton() {
        await this.click(this.completeRegistrationButton);
    }

    async getHomePageWelcomeMessage() {
        return await this.getText(this.homePageWelcomeMessage);
    }

    async loginToApp(emailId: string, password: string) {
        await this.enterText(this.loginEmailTextBox, emailId);
        await this.enterText(this.loginPasswordTextBox, password);
        await this.click(this.loginButton);
    }

    async getAlertMessage() {
        return await this.getText(this.alertMessageNotification);
    }

    async clearAllFilters() {
        await this.click(this.clearAllFiltersButton);
    }

    async getFilteredBrandName() {
        return await this.getText(this.productBrandName);
    }
}
