import { Locator, Page } from "@playwright/test";
import {BasePage} from "./base.page";
import {ElementActions} from "../../lib/core/helpers/interaction.helper";
import {AppRoutes} from "../../constant/endpoints.constant";
import {HeaderComponent} from "../components/header.component";

export class LoginPage extends BasePage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly headerComponent: HeaderComponent;
    readonly cardDesc: Locator;
    readonly cardPrice: Locator;

    constructor(page: Page) {
        super(page);
        this.emailInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.cardDesc = page.locator(' .inventory_item_desc');
        this.cardPrice = page.locator(' .inventory_item_price');
        this.headerComponent = new HeaderComponent(this.page);
    }

    async init() {
        this.url = AppRoutes.loginPage;
        return this;
    }

    async login(email: string, password: string) {
        await ElementActions.fillInput(this.emailInput, email);
        await ElementActions.fillInput(this.passwordInput, password);
        await ElementActions.click(this.loginButton);
    }
}
