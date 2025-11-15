import { Page } from '@playwright/test'; [cite: 73]

export class ProductsPage {
    // Propiedades
    readonly page: Page; [cite: 75]
    readonly title; [cite: 76]

    // Constructor
    constructor(page: Page) { [cite: 77]
        this.page = page; [cite: 79]
        this.title = page.locator('.product_label'); [cite: 80, 78]
    }

    // Acción: Verificar que estamos en la página de productos
    async verifyIsOnProductsPage() { [cite: 85]
        await this.title.waitFor(); [cite: 87]
    }
}