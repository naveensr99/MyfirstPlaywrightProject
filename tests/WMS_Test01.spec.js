require('ts-node/register');
const { test, expect } = require('@playwright/test');
const { getItemNumber } = require('../db.ts');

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
    await page.locator('#menuButtonToggle').waitFor({ state: 'visible' });
    
    return page;
}

test('simple WMS test', async ({browser}) => {
    const itemNumber = await getItemNumber();
    const page = await preRequisite({browser});

    const menuToggle = page.locator('#menuButtonToggle');
    const menuSearchTextBox = page.locator("[data-hj-test-id='menuSearchTextBox']");

    await menuToggle.click();
    await menuSearchTextBox.fill('Inventory Report');
    await page.getByText('Inventory Report', { exact: true }).click();

    const itemNumberLabel = page.getByText('Item Number', { exact: true });
    console.log('Item Number label:', await itemNumberLabel.evaluate(element => ({
        tag: element.tagName,
        html: element.outerHTML,
        parent: element.parentElement.outerHTML,
        inputs: Array.from(document.querySelectorAll('input')).map(input => ({
            id: input.id,
            name: input.name,
            placeholder: input.placeholder,
            ariaLabel: input.getAttribute('aria-label')
        }))
    })));

    const itemNumberInput = page
        .getByText('Item Number', { exact: true })
        .locator('xpath=../following-sibling::*')
        .getByRole('textbox');
    if (await itemNumberInput.count() === 0) {
        throw new Error('Could not locate the Item Number input');
    }
    await itemNumberInput.fill(itemNumber);
    await expect(itemNumberInput).toHaveValue(itemNumber);
});
