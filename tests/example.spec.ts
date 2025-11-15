import { test, expect } from '@playwright/test'; 
import { LoginPage } from '../pages/LoginPage'; 
import { ProductsPage } from '../pages/ProductPage'; 

test('Login exitoso en SauceDemo con POM', async ({ page }) => { 
    // Inicializamos las clases de página
    const loginPage = new LoginPage(page); 
    const productsPage = new ProductsPage(page);

    // Usamos las acciones de LoginPage
    await loginPage.goto(); 
    await loginPage.login('standard_user', 'secret_sauce'); 

    // Usamos las acciones y verificaciones de ProductsPage
    await productsPage.verifyIsOnProductsPage(); 
    await expect(productsPage.title).toHaveText('Products');
});