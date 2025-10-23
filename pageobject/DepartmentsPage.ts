import { BasePage } from "./BasePage";
import { Locator, Page } from "@playwright/test";

export class DepartmentsPage extends BasePage {
    departmentsLink: Locator;
    buttonAddNew: Locator;
    departmentsName: Locator;
    departmentsLeaderSelect: Locator;
    departmentsMemberSelect: Locator;
    departmentsStatusStop: Locator;
    departmentsStatusActive: Locator;
    buttonCreated: Locator;
    buttonClose: Locator;
    dropdownOptionXPath: string;
    titleDepartmentsName: Locator;
    titleDepartmentsLeaderName: Locator;
    titleDepartmentsMemberName: Locator;
    titleDepartmentsStatus: Locator;
    leaderPlaceholder: Locator;
    memberPlaceholder: Locator;
    errorDepartmentsName: Locator;
    errorLeaderName: Locator;
    errorMemberName: Locator;
    tableDepartments: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.departmentsLink = page.locator("//li[@class='nav-item child']//p[contains(text(),'Bộ phận/Dự án')]");
        this.buttonAddNew = page.locator("//a[text()='Thêm mới']");
        this.departmentsName = page.locator("//input[@name='name']");
        this.departmentsLeaderSelect = page.locator("//span[@class='select2-selection__rendered']")
        this.departmentsMemberSelect = page.locator("//input[@class='select2-search__field']");
        //this.departmentsMemberSelects = page.locator("//ul[@class='select2-selection__rendered']");
        this.departmentsStatusStop = page.locator("//label[contains(text(),'Dừng')]");
        this.departmentsStatusActive = page.locator("//label[contains(text(),'Hoạt động')]");
        this.buttonCreated = page.locator("//input[@type='submit']");
        this.buttonClose = page.locator("//a[text()='Đóng']");
        this.dropdownOptionXPath = `//li[contains(text(),'{{optionText}}')]`;
        this.titleDepartmentsName = page.locator("//label[@for='inputName']");
        this.titleDepartmentsLeaderName = page.locator('text="Trưởng nhóm"');
        this.titleDepartmentsMemberName = page.locator('text="Nhân viên"');
        this.titleDepartmentsStatus = page.locator('text="Trạng thái"');
        this.leaderPlaceholder = page.locator('.select2-selection__placeholder');
        this.memberPlaceholder = page.locator('.select2-search__field');
        this.departmentsStatusActive = page.locator('text="Hoạt động"');
        this.errorDepartmentsName = page.locator("//input[@name='name']/following-sibling::div");
        this.errorLeaderName = page.locator("//select[@name='manage_id']/following-sibling::div");
        this.errorMemberName = page.locator("//select[@data-placeholder='Chọn thành viên']/following-sibling::div");
        this.tableDepartments = page.locator('.table-responsive');
    }

    async goToDepartmentsPage(url: string) {
        await this.goToPage(url);
    }

    async clickToDepartmentsPage() {
        await this.clickToElement(this.departmentsLink);
    }
    async clickToButtonAddNew() {
        await this.clickToElement(this.buttonAddNew);
    }
    async goToAddDepartmentsPage() {
        await this.clickToDepartmentsPage();
        await this.clickToButtonAddNew();
    }

    async addDepartments(departmentsName: string , leaderName: string ,memberName: string ) {
        await this.goToAddDepartmentsPage();

        await this.departmentsNameInput(departmentsName);
        await this.selectLeader(leaderName);
        await this.selectMember(memberName);
        await this.checkRadioStatusActive();
        //await this.clickToButtonCreate();
        console.log("chạy den day");
    }
    async departmentsNameInput(departmentsName: string) {
        await this.inputToTextbox(this.departmentsName, departmentsName);

    }
    async clickToButtonCreate() {
        await this.clickToElement(this.buttonCreated);
    }

    async clickToButtonClose() {
        await this.clickToElement(this.buttonClose);
    }
    async selectLeader(leaderName: string) {
        await this.selectDropdownByText(this.departmentsLeaderSelect, this.dropdownOptionXPath, leaderName);
    }

    async selectMember(memberName: string) {
        await this.selectDropdownByText(this.departmentsMemberSelect, this.dropdownOptionXPath, memberName);
    }

    async selectMembers(memberName1: string, memberName2: string) {
        await this.selectDropdownByText(this.departmentsMemberSelect, this.dropdownOptionXPath, memberName1);
        await this.selectDropdownByText(this.departmentsMemberSelect, this.dropdownOptionXPath, memberName2);
    }

    async checkRadioStatusStop() {
        await this.check(this.departmentsStatusStop);
    }
  async checkRadioStatusActive() {
        await this.check(this.departmentsStatusActive);
    }
    async getErrorMessage(locator: Locator) {
        return await this.getText(locator);
    }  

    async clickEditButtonByDepartmentName(departmentsName: string) {
        const rowLocator = this.page.locator("//table//tr").filter({
            has: this.page.locator(`td:has-text("${departmentsName}")`),
        });
        const editButtonLocator = rowLocator.locator("td:last-child a[data-original-title='Chỉnh sửa']");
       await this.waitForVisible(editButtonLocator);
       await this.clickToElement(editButtonLocator);
    }

    async getValueText(locator: Locator) {
      return await this.getValue(locator);

    }
    async getValueTextDropdown(locator: Locator) {
        return await this.getText(locator);

    }



}
