import { BasePage } from "./BasePage";
import { Locator, Page } from "@playwright/test";

export class LoginPage extends BasePage {
    usernameInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;
    errorEmailMessage: Locator;
    errorPassMessage: Locator;
    forgotPass: Locator;
    changePass: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.usernameInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('button[type="submit"]');
        this.errorEmailMessage = page.locator("//input[@id='email']/parent::div/child::span/child::strong");
        this.errorPassMessage = page.locator("//input[@id='password']/parent::div/child::span/child::strong");
        this.forgotPass = page.locator("//a[@class='btn btn-link']");
        this.changePass = page.locator("//a[@href='/password/change']");

    }

    async gotoLoginPage(url: string) {
        await this.goToPage(url);
    }

    async login(username: string, password: string) {
        await this.inputToTextbox(this.usernameInput, username);
        await this.inputToTextbox(this.passwordInput, password);
        await this.clickToElement(this.loginButton);
    }

    async getErrorEmailMessage() {
        return await this.getText(this.errorEmailMessage);
    }
    async getErrorPasslMessage() {
        return await this.getText(this.errorPassMessage);

    }
    async clickButtonForgotPass() {
        await this.clickToElement(this.changePass);

    }


}