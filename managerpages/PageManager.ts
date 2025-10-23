import { Page } from '@playwright/test';
import { LoginPage } from '../pageobject/LoginPage';
import { DepartmentsPage } from '../pageobject/DepartmentsPage';
// import { SidebarPage } from '../components/SidebarPage';


export class PageManager {
    private _loginPage?: LoginPage;
    private _departmentsPage?: DepartmentsPage;
    // private _sidebarPage?: SidebarPage;

    constructor(private page: Page) { }

    get loginPage(): LoginPage {
        if (!this._loginPage) this._loginPage = new LoginPage(this.page);
        return this._loginPage;
    }

    get departmentsPage(): DepartmentsPage {
        if (!this._departmentsPage) this._departmentsPage = new DepartmentsPage(this.page);
        return this._departmentsPage;
    }


    // get getsidebarPage(): SidebarPage {
    //     if (!this._sidebarPage)  this._sidebarPage = new SidebarPage(this.page, this);
    //     return this._sidebarPage;
    // }

}