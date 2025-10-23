import { test, expect } from '@playwright/test';
import { dataTest } from '../data/DataTest';
import { message } from '../data/Messages';
import { PageManager } from '../managerpages/PageManager';

test.describe('Login Tests', () => {
  let pm: PageManager;

  test.beforeEach(async ({ page }) => {
        pm = new PageManager(page);
    await pm.loginPage.gotoLoginPage('aikao url');

  });

  test('Login successful with valid account', async ({ page }) => {
    await pm.loginPage.login(dataTest.validLoginUser.username, dataTest.validLoginUser.password);
    await expect(page).toHaveURL(dataTest.url.DashboardPage);
  });

  test('Show error when entering wrong password', async ({ page }) => {
     await pm.loginPage.login(dataTest.validLoginUser.username, dataTest.invalidLoginUser.password);
    await expect(pm.loginPage.errorEmailMessage).toBeVisible(); 
    await expect(pm.loginPage.getErrorEmailMessage()).resolves.toContain(message.loginMessage.loginFail);
  });

  test('Do not allow login with empty username or password', async ({ page }) => {
    await pm.loginPage.login('', '');
    await expect(pm.loginPage.errorEmailMessage).toBeVisible();
    await expect(pm.loginPage.errorPassMessage).toBeVisible();
    await expect(pm.loginPage.getErrorEmailMessage()).resolves.toContain(message.loginMessage.notInputEmail);
    await expect(pm.loginPage.getErrorPasslMessage()).resolves.toContain(message.loginMessage.notInputPass);

  });
  test('forget password', async ({ page }) => {
    await pm.loginPage.login(dataTest.validLoginUser.username, dataTest.validLoginUser.password);
    await expect(page).toHaveURL(dataTest.url.DashboardPage);
    await pm.loginPage.clickButtonForgotPass();

  });

});
