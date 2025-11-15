import { expect, Page } from '@playwright/test'; 

export class ProductsPage {
    // Propiedades
    readonly page: Page; 
    readonly title;

    // Constructor
    constructor(page: Page) { 
        this.page = page; 
        this.title = page.locator('.title');
    }

    // Acción: Verificar que estamos en la página de productos
    async verifyIsOnProductsPage() {
        await this.page.waitForURL('**/inventory.html');
        await expect(this.title).toBeVisible({timeout: 5000}); 
    }
}