import { Page } from '@playwright/test'
import { DocsEnterpriseLocatos } from '../pages/docs.enterprise.locators'


export class DocsEnterpriseDemo {
    constructor(private page:Page){}

    async loadPage(){
                await this.page.goto('https://www.onlyoffice.com/ru/');
    }

    async goToEnterpriseDemo(){
        await this.page.locator(DocsEnterpriseLocatos.ENTERPRISE_EDROP_MENU).hover();
        await this.page.locator(DocsEnterpriseLocatos.WHY_ENTERPRISE).click();
        await this.page.locator(DocsEnterpriseLocatos.PLAN_FREE_DEMONSTATION_BTN).click();
    }
}