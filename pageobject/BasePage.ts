import logger from '../utils/logger.js';
import { Locator, Page } from '@playwright/test';
export class BasePage {
  protected page;

  constructor(page: Page) {
    this.page = page;
  }

  async isEnabled(locator: Locator) {
    return await locator.isEnabled();
  }

  async goToPage(url: string) {
    await this.page.goto(url);
  }

  async inputToTextbox(locator: Locator, name: string) {
    await locator.fill(name);
  }

  async clickToElement(locator: Locator) {
    await locator.click();
  }
  async doubleClick(locator: Locator) {
    await locator.dblclick();
  }

  async waitForTimeout(time: number) {
    await this.page.waitForTimeout(time);
  }

  async waitForVisible(locator: Locator) {
    await locator.waitFor({ state: 'visible' });
  }

  async waitForHidden(locator: Locator) {
    await locator.waitFor({ state: 'hidden' });
  }

  async getText(locator: Locator) {
    await locator.waitFor({ state: 'visible' });
    return await locator.textContent();
  }

  async getAttribute(locator: Locator, attrName: string) {
    return await locator.getAttribute(attrName);
  }

  async getValue(locator: Locator) {
    return await locator.inputValue();
  }

  // async selectDropdown(dropdownLocator: Locator, optionText: string) {
  //     await dropdownLocator.click();
  //     const dynamicXPath = this.dropdownOptionXPath.replace('{{optionText}}', optionText);
  //     const optionLocator = this.registerTab.locator(dynamicXPath);
  //     await optionLocator.waitFor({ state: 'visible' });
  //     await optionLocator.click();
  // }
  async selectDropdownByText(dropdownLocator: Locator, dynamicLocator: string, text: string) {
    await dropdownLocator.click();
    const locator = dynamicLocator.replace('{{optionText}}', text);
    const optionLocator = this.page.locator(locator);
    await optionLocator.waitFor({ state: 'visible' });
    await optionLocator.click();
  }

  async hover(locator: Locator) {
    await locator.hover();
  }
  async pressKey(locator: Locator, key: string) {
    await locator.press(key);
  }
  async clear(locator: Locator) {
    await locator.fill('');
  }

  async check(locator: Locator) {
    if (!(await locator.isChecked())) {
      await locator.check();
    }
  }

  async uncheck(locator: Locator) {
    if (await locator.isChecked()) {
      await locator.uncheck();
    }
  }

  async scrollToElement(locator: Locator) {
    await locator.scrollIntoViewIfNeeded();
  }


}