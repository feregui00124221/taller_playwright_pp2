import { test, expect } from '@playwright/test'; [cite: 92]
import { LoginPage } from '../pages/LoginPage'; [cite: 93]
import { ProductsPage } from '../pages/ProductsPage'; [cite: 94]

test('Login exitoso en SauceDemo con POM', async ({ page }) => { [cite: 95]
    // Inicializamos las clases de página
    const loginPage = new LoginPage(page); [cite: 96]
    const productsPage = new ProductsPage(page); [cite: 97, 98]

    // Usamos las acciones de LoginPage
    await loginPage.goto(); [cite: 99]
    await loginPage.login('standard_user', 'secret_sauce'); [cite: 100]

    // Usamos las acciones y verificaciones de ProductsPage
    await productsPage.verifyIsOnProductsPage(); [cite: 104]
    await expect(productsPage.title).toHaveText('Products'); [cite: 107]
});