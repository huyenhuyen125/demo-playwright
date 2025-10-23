import { test, expect } from '@playwright/test';
import { dataTest } from '../data/DataTest';
import { message } from '../data/Messages';
import { PageManager } from '../managerpages/PageManager';
import logger from '../utils/logger';


let pm: PageManager;

test.beforeEach(async ({ page }) => {
  pm = new PageManager(page);

  logger.info('login to page');
  await pm.loginPage.gotoLoginPage('aikao url');
  await pm.loginPage.login(dataTest.validLoginUser.username, dataTest.validLoginUser.password);

  logger.info('truy cập trang bộ phận - dự án');
  await pm.departmentsPage.clickToDepartmentsPage();
  await expect(page).toHaveURL(dataTest.url.DepartmentsPage);
});

test.describe('Check add Departments screen', () => {
  test.beforeEach(async ({ page }) => {
    logger.info('click button addNew của trang bộ phận - dự án');
    await pm.departmentsPage.clickToButtonAddNew();
    await expect(page).toHaveURL(dataTest.url.AddDepartmentPage);
  });

  test('kiểm tra hạng mục trên màn hình', async ({ page }) => {
    await pm.departmentsPage.goToAddDepartmentsPage();

    logger.info('kiểm tra title trang');
    await expect(page).toHaveTitle(dataTest.titlePages.titleAddDepartments);

    logger.info('kiểm tra các trường có tồn tại và placeholder');
    await expect(pm.departmentsPage.titleDepartmentsName).toBeVisible();
    await expect(pm.departmentsPage.titleDepartmentsLeaderName).toBeVisible();
    await expect(pm.departmentsPage.titleDepartmentsMemberName).toBeVisible();
    await expect(pm.departmentsPage.titleDepartmentsStatus).toBeVisible();
    await expect(pm.departmentsPage.leaderPlaceholder).toHaveText('Chọn quản lý');
    await expect(pm.departmentsPage.memberPlaceholder).toHaveAttribute('placeholder', 'Chọn thành viên');

    logger.info('kiểm tra defaul của radio button');
    await expect(pm.departmentsPage.departmentsStatusActive).toBeChecked();

  });

  test('thêm mới bộ phận - dự án thành cônng/ chọn 1 nhân viên ', async ({ page }) => {
    await pm.departmentsPage.goToAddDepartmentsPage();
    await pm.departmentsPage.departmentsNameInput("test2");
    await pm.departmentsPage.selectLeader("Tester 8359");
    await pm.departmentsPage.selectMember("Tester 1372");
    await pm.departmentsPage.checkRadioStatusStop();
    await pm.departmentsPage.clickToButtonCreate();
  });

  test('thêm mới bộ phận - dự án thành cônng/ chọn nhiều nhân viên ', async ({ page }) => {
    await pm.departmentsPage.goToAddDepartmentsPage();
    await pm.departmentsPage.departmentsNameInput("test2");
    await pm.departmentsPage.selectLeader("Tester 8359");
    await pm.departmentsPage.selectMembers("Tester 1372", "Nguyễn Thị Huyền");
    await pm.departmentsPage.checkRadioStatusStop();
    await pm.departmentsPage.clickToButtonCreate();
  });

  test('thêm mới bộ phận - dự án thành cônng/ status = hoạt động', async ({ page }) => {
    await pm.departmentsPage.goToAddDepartmentsPage();
    await pm.departmentsPage.departmentsNameInput("test2");
    await pm.departmentsPage.selectLeader("Tester 8359");
    await pm.departmentsPage.selectMembers("Tester 1372", "Nguyễn Thị Huyền");
    await pm.departmentsPage.checkRadioStatusActive();
    await pm.departmentsPage.clickToButtonCreate();
  });

  test('kiểm tra thêm mới thất bại', async ({ page }) => {
    await pm.departmentsPage.goToAddDepartmentsPage();
    logger.info('không nhập');
    await pm.departmentsPage.clickToButtonCreate();
    await expect(pm.departmentsPage.getErrorMessage(pm.departmentsPage.errorDepartmentsName)).resolves.toContain(message.addDepartmentsMessage.notInputDepartmentsName);
    await expect(pm.departmentsPage.getErrorMessage(pm.departmentsPage.errorLeaderName)).resolves.toContain(message.addDepartmentsMessage.notInputLeaderName);
    await expect(pm.departmentsPage.getErrorMessage(pm.departmentsPage.errorMemberName)).resolves.toContain(message.addDepartmentsMessage.notInputMemberName);

    logger.info('Nhập dự án đã tồn tại');
    // press()
    await pm.departmentsPage.departmentsNameInput("hhh");
    await pm.departmentsPage.clickToButtonCreate();
    await expect(pm.departmentsPage.getErrorMessage(pm.departmentsPage.errorDepartmentsName)).resolves.toContain(message.addDepartmentsMessage.inputDepartmentsNameExist);

  });

});

test.describe('Check edit Departments screen', () => {

  test.beforeEach(async ({ page }) => {
    logger.info('kiểm tra khi click button edit');
    await pm.departmentsPage.clickEditButtonByDepartmentName("hhh");

  });

  test('verify dữ liệu trên màn hình edit của dự án hhh', async ({ page }) => {

    logger.info('verify title page');
    await expect(page).toHaveTitle(dataTest.titlePages.titleEditDepartments);

    console.log("verify dữ liệu trong textbox Bộ phận/Dự án *");
    const actualValue = await pm.departmentsPage.getValueText(pm.departmentsPage.departmentsName);
    await expect(actualValue).toBe("hhh");

    console.log("verify dữ liệu trong textboxTrưởng nhóm *");
    await expect(pm.departmentsPage.getValueTextDropdown(pm.departmentsPage.departmentsLeaderSelect)).resolves.toBe("Tester 8642");

    console.log("verify dữ liệu trong textbox Nhân viên *");
    const selectedItems = await page.locator('.select2-selection__choice').evaluateAll(items =>
      items.map(item => item.textContent.replace(/×/g, '').trim())
    );
    await expect(selectedItems).toContain("Tester 8642");
    await expect(selectedItems).toContain("Tester 4226");

    console.log("verify dữ liệu checkbox status");
    await expect(pm.departmentsPage.departmentsStatusStop).toBeChecked();
  });

  test('Kiểm tra sửa đổi thất bại', async ({ page }) => {

    logger.info('ko nhập tên dự án');
    await pm.departmentsPage.departmentsNameInput(" ");

    logger.info('xóa nhân viên');
    const removeButtons = page.locator('.select2-selection__choice__remove');
    const count = await removeButtons.count();
    for (let i = 0; i < count; i++) {
      await removeButtons.nth(0).click(); // Luôn click vào phần tử đầu tiên
    }
    await page.keyboard.press("Escape");
    await pm.departmentsPage.clickToButtonCreate();
    await expect(pm.departmentsPage.getErrorMessage(pm.departmentsPage.errorDepartmentsName)).resolves.toContain(message.addDepartmentsMessage.notInputDepartmentsName);
    await expect(pm.departmentsPage.getErrorMessage(pm.departmentsPage.errorMemberName)).resolves.toContain(message.addDepartmentsMessage.notInputMemberName);

    logger.info('edit thành dự án đã tồn tại');
    await pm.departmentsPage.departmentsNameInput("Tester");
    await pm.departmentsPage.clickToButtonCreate();
    await expect(pm.departmentsPage.getErrorMessage(pm.departmentsPage.errorDepartmentsName)).resolves.toContain(message.addDepartmentsMessage.inputDepartmentsNameExist);
    await expect(pm.departmentsPage.getErrorMessage(pm.departmentsPage.errorMemberName)).resolves.toContain(message.addDepartmentsMessage.notInputMemberName);
  });


  test('Kiểm tra edit thành công', async ({ page }) => {

    logger.info('edit bộ phần dự án');
    await pm.departmentsPage.departmentsNameInput("hhh2");
    logger.info('xóa all nhân viên ');
    const removeButtons = page.locator('.select2-selection__choice__remove');
    const count = await removeButtons.count();
    for (let i = 0; i < count; i++) {
      await removeButtons.nth(0).click();
    }
    await page.keyboard.press("Escape");
    logger.info('thêm lại nhân viên');
    await pm.departmentsPage.selectLeader("Tester 8359");
    await pm.departmentsPage.clickToButtonCreate();
    logger.info('edit thành công chuyển về màn hình list');
    await expect(page).toHaveURL(dataTest.url.DepartmentsPage);

  });

  test('Kiểm tra button đóng tại màn hình edit', async ({ page }) => {

    logger.info('edit bộ phần dự án');
    await pm.departmentsPage.departmentsNameInput("hhh2");
    logger.info('xóa all nhân viên ');
    const removeButtons = page.locator('.select2-selection__choice__remove');
    const count = await removeButtons.count();
    for (let i = 0; i < count; i++) {
      await removeButtons.nth(0).click();
    }
    await page.keyboard.press("Escape");
    await pm.departmentsPage.clickToButtonClose();
    await expect(page).toHaveURL(dataTest.url.DepartmentsPage);
  });

});

test.describe('Check Departments screen', () => {

  test('Verify dữ liệu trong bảng sau khi tạo', async ({ page }) => {
    const row = page.locator("//table//tr").filter({
      has: page.locator('td:has-text("hhh")'),
    });

    await expect(row).toBeVisible();
    const cells = row.locator('td');
    const actualData = await cells.allInnerTexts();
    const rowData = actualData.map(t => t.trim());
    await expect(rowData).toEqual([
      "2", "hhh", "Tester 8642", "Tester 4226", "Tester 8642", "Dừng"
    ]);
  });

});