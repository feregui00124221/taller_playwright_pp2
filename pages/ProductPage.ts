import { Page } from '@playwright/test'; 

export class ProductsPage {
    // Propiedades
    readonly page: Page; 
    readonly title;

    // Constructor
    constructor(page: Page) { 
        this.page = page; 
        this.title = page.locator('.product_label');
    }

    // Acción: Verificar que estamos en la página de productos
    async verifyIsOnProductsPage() {
        await this.title.waitFor(); 
    }
}