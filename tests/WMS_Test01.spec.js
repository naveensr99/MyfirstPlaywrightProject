import { test, expect } from '@playwright/test';



async function preRequisite({browser}) { 
    const context = await browser.newContext();
    const page = await context.newPage();

    const username = page.locator("[placeholder='User Name']");
    const password = page.locator("[placeholder='Password']");

    const LoginBtn=page.locator("[data-hj-test-id='actionButton']");
    
    await page.goto('https://eclwatestweb.koerbercloud.com/core/Default.html');
    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('domcontentloaded');
    await username.fill('AUSERM12');
    await password.fill('HIGHSCORE');
    await LoginBtn.click();
    
    return page;
}

async function configureEmployeeWarehouse({page}) {

    const supplyChainAdvantageBtn=page.getByText('Supply Chain Advantage');
    const kMotionUserManagementBtn=page.getByText('K.Motion User Management');
    const setupBtn=page.getByText('Setup');

    const menuToggle=page.locator('#menuButtonToggle');

    const menuSearchTxtBox=page.locator("[data-hj-test-id='menuSearchTextBox']");

    
    const employeesBtn=page.locator('span').filter({ hasText: 'Employees' }).last();

    const employeeTextbok=page.locator('input.k-textbox');

    const queryBtn=page.getByText('Query');

    const employeeSlNoHyperLink=page.locator('(//tr/td/a)[2]');

    await page.waitForLoadState('networkidle');

    await menuToggle.click();
    await menuSearchTxtBox.fill('Employees');
    await supplyChainAdvantageBtn.click();
    await kMotionUserManagementBtn.click();
    await employeesBtn.click();

    await employeeTextbok.fill('AUSERM12');

    await queryBtn.click();

    await employeeSlNoHyperLink.click();

    await page.pause();


}



test('simple WMS test', async ({browser}) => {
    const page = await preRequisite({browser});

    await configureEmployeeWarehouse({page});

    const supplyChainAdvantageBtn=page.getByText('Supply Chain Advantage');

    
    const menuSearchTxtBox=page.locator("[data-hj-test-id='menuSearchTextBox']");

    const menuToggle=page.locator('#menuButtonToggle');

    const kMotionAdvnatageDashboard=page.getByText('K.Motion Advantage Dashboard');


    const shippingBtn=page.getByText('Shipping');

    const pageTitle=await page.title();

    console.log(pageTitle);

    //Ecolab - Test
    await expect(page).toHaveTitle(pageTitle);
    await page.screenshot({path: 'screenshot.png'});

    await menuToggle.click();

    await menuSearchTxtBox.fill('Outbound order');
    await supplyChainAdvantageBtn.click();
    await kMotionAdvnatageDashboard.click();

    await shippingBtn.click();

    await page.getByText('Outbound Orders', { exact: true }).click();
    

    // await page.getByLabel("Warehouse").selectOption("US23");

    //  await page.locator("//select[@data-role='dropdownlist']").nth(0).selectOption("US23");



    await page.pause();





});
