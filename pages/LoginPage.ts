import { Page } from '@playwright/test'; [cite: 35]

export class LoginPage {
    // Declaración de propiedades
    readonly page: Page; [cite: 37]
    readonly usernameInput; [cite: 38]
    readonly passwordInput; [cite: 38]
    readonly loginButton; [cite: 38]

    // Constructor para inicializar las propiedades
    constructor(page: Page) { [cite: 39]
        this.page = page; [cite: 40]
        this.usernameInput = page.locator('#user-name'); [cite: 41, 65]
        this.passwordInput = page.locator('#password'); [cite: 42, 66]
        this.loginButton = page.locator('#login-button'); [cite: 43, 67]
    }

    // Acción: Navegar a la página de login
    async goto() { [cite: 44]
        await this.page.goto('https://www.saucedemo.com/v1/index.html'); [cite: 68]
    }

    // Acción: Llenar formulario y hacer login
    async login(username: string, password: string) { [cite: 69]
        await this.usernameInput.fill(username); [cite: 70]
        await this.passwordInput.fill(password); [cite: 71]
        await this.loginButton.click(); [cite: 72]
    }
}