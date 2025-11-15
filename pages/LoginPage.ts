import { Page } from '@playwright/test'; 

export class LoginPage {
    // Declaración de propiedades
    readonly page: Page; 
    readonly usernameInput; 
    readonly passwordInput; 
    readonly loginButton; 

    // Constructor para inicializar las propiedades
    constructor(page: Page) { 
        this.page = page; 
        this.usernameInput = page.locator('#user-name'); 
        this.passwordInput = page.locator('#password'); 
        this.loginButton = page.locator('#login-button'); 
    }

    // Acción: Navegar a la página de login
    async goto() { 
        await this.page.goto('https://www.saucedemo.com/v1/index.html'); 
    }

    // Acción: Llenar formulario y hacer login
    async login(username: string, password: string) { 
        await this.usernameInput.fill(username); 
        await this.passwordInput.fill(password); 
        await this.loginButton.click(); 
    }
}