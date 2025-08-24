import { test, expect } from '@playwright/test';
import { DocsEnterpriseDemo } from '../pages/enterprise_demo';
import { DocsEnterpriseLocatos } from '../pages/docs.enterprise.locators';


test('Тест формы бесплатного демо Enterprise', async ({ page })=>{
    const demoPage = new DocsEnterpriseDemo(page);

    await test.step('Запускаем браузер и загружаем главную страницу сайта', async() => {
        await demoPage.loadPage();
    });

    await test.step('Переходим на страницу формы бесплатного демо Enterprise', async() => {
        await demoPage.goToEnterpriseDemo();
    })

    await test.step('Проверяем url, форму', async() => {
        await expect(page).toHaveURL('https://www.onlyoffice.com/ru/demo-order.aspx');
        await expect(page.locator(DocsEnterpriseLocatos.INPUT_NAME_FIELD)).toBeVisible();
        await expect(page.locator(DocsEnterpriseLocatos.INPUT_EMAIL_FIELD)).toBeVisible();
    })
})