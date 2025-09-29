import { BaseComponent } from "./base.component";
import { Locator, Page } from "@playwright/test";
import { ElementActions } from "../../lib/core/helpers/interaction.helper";

export class HeaderComponent extends BaseComponent {
    readonly container: Locator;
    readonly primaryHeader: Locator;
    readonly openMenuButton: Locator;
    readonly closeMenuButton: Locator;
    readonly inventoryLink: Locator;
    readonly aboutLink: Locator;
    readonly logoutLink: Locator;
    readonly resetAppStateLink: Locator;
    readonly shoppingCartLink: Locator;
    readonly title: Locator;
    readonly activeOption: Locator;
    readonly sortSelect: Locator;

    constructor(page: Page) {
        super(page);

        this.container = page.locator('#header_container');
        this.primaryHeader = this.container.locator('.primary_header');

        this.openMenuButton = page.locator('#react-burger-menu-btn');
        this.closeMenuButton = page.locator('#react-burger-cross-btn');

        this.inventoryLink = page.locator('#inventory_sidebar_link');
        this.aboutLink = page.locator('#about_sidebar_link');
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.resetAppStateLink = page.locator('#reset_sidebar_link');

        this.shoppingCartLink = page.locator('#shopping_cart_container');

        this.title = this.container.locator('.title');
        this.activeOption = this.container.locator('.active_option');
        this.sortSelect = this.container.locator('select.product_sort_container');
    }

    async allElementsVisible() {
        await ElementActions.expectAll([
            this.container,
            this.primaryHeader,
            this.openMenuButton,
            this.closeMenuButton,
            this.inventoryLink,
            this.aboutLink,
            this.logoutLink,
            this.resetAppStateLink,
            this.shoppingCartLink,
            this.title,
            this.activeOption,
            this.sortSelect,
        ]);
    }

    async openMenu() {
        await ElementActions.click(this.openMenuButton);
    }

    async closeMenu() {
        await ElementActions.click(this.closeMenuButton);
    }

    async goToInventory() {
        await ElementActions.click(this.inventoryLink);
    }

    async goToAbout() {
        await ElementActions.click(this.aboutLink);
    }

    async logout() {
        await ElementActions.click(this.logoutLink);
    }

    async resetAppState() {
        await ElementActions.click(this.resetAppStateLink);
    }

    async openCart() {
        await ElementActions.click(this.shoppingCartLink);
    }

    async sortBy(value: string) {
        await this.sortSelect.selectOption(value);
    }

    async getActiveSortOption(): Promise<string> {
        return this.activeOption.innerText();
    }
}