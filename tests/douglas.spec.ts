import { test, expect } from '@playwright/test';
import { DouglasPage } from '../pages/DouglasPage';
import * as perfumesData from '../data/perfumesData.json';
import * as userData from '../data/registerUser.json';
import * as userCreds from '../data/userCreds.json';

let douglasPage: DouglasPage;

test.beforeEach(async ({ page }) => {
    douglasPage = new DouglasPage(page);
    await douglasPage.navigateToDouglas();
});

test(`List Products`, async () => {
    await douglasPage.navigateToCategory('Parfum');
    await douglasPage.filterPerfumes(perfumesData.data1.actions, perfumesData.data1.brand, perfumesData.data1.productType, perfumesData.data1.forWhom);
    expect(await douglasPage.getFilteredBrandName()).toBe(perfumesData.data1.brand);
    await douglasPage.clearAllFilters();
    await douglasPage.filterPerfumes(perfumesData.data2.actions, perfumesData.data2.brand, perfumesData.data2.productType, perfumesData.data2.forWhom);
    expect(await douglasPage.getFilteredBrandName()).toBe(perfumesData.data2.brand);
    await douglasPage.clearAllFilters();
    await douglasPage.filterPerfumes(perfumesData.data3.actions, perfumesData.data3.brand, perfumesData.data3.productType, perfumesData.data3.forWhom);
    expect(await douglasPage.getFilteredBrandName()).toBe(perfumesData.data3.brand);
});

test(`Register User`, async () => {
    await douglasPage.navigateToLoginPage();
    await douglasPage.registerUser(userData.user1.firstName, userData.user1.lastName, userData.user1.dob, userData.user1.gender, userData.user1.password);
    expect(await douglasPage.getWelcomeMessage()).toBe('Herzlich willkommen, Shagun Sharma!');
    await douglasPage.clickOnCompleteRegistrationButton();
    expect(await douglasPage.getHomePageWelcomeMessage()).toBe('Hallo, Shagun!');
});

test(`Login with valid credentials`, async () => {
    await douglasPage.navigateToLoginPage();
    await douglasPage.loginToApp(userCreds.validCreds.email, userCreds.validCreds.password);
    expect(await douglasPage.getHomePageWelcomeMessage()).toBe('Hallo, Shagun!');
});

test(`Login with invalid credentials`, async () => {
    await douglasPage.navigateToLoginPage();
    await douglasPage.loginToApp(userCreds.invalidCreds.email, userCreds.invalidCreds.password);
    expect(await douglasPage.getAlertMessage()).toBe('Es ist ein Fehler aufgetreten');
});
