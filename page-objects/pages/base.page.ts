import {Page, expect, Locator} from '@playwright/test';
import {AppConfig} from "../../configs/app-config";

export abstract class BasePage {
    protected readonly page: Page;
    protected url!: string;

    constructor(page: Page) {
        this.page = page;
    }

    abstract init(params?: Record<string, any>): this | Promise<this>;

    async open(path: string = this.url) {
        console.log(`open ${AppConfig.baseUrl + path}`);
        await this.page.goto(AppConfig.baseUrl + path, { waitUntil: 'networkidle' });
    }

    async shouldHaveUrl(path: string) {
        await expect(this.page).toHaveURL(AppConfig.baseUrl + path);
    }

    async waitNetworkKidLoadState() {
        await this.page.waitForLoadState('networkidle');
    }

    async waitForDomContentLoad() {
        await this.page.waitForLoadState('domcontentloaded');
    }

    async waitForLoadState() {
        await this.page.waitForLoadState(`load`);
    }

    async waitForTimeout(timeout = 5000) {
        await this.page.waitForTimeout(timeout);
    }

    async reloadPage() {
        await this.page.reload();
        await this.waitForDomContentLoad();
    }

    async clickEnterButton() {
        await this.page.keyboard.press("Enter");
    }

    async toHaveScreenshot(
        name: string | string[],
        options: {
            removeCss?: boolean;
            resetFontStyles?: boolean;
            maxDiffPixelRatio?: number;
            maxDiffPixels?: number;
            threshold?: number;
            mask?: Locator[];
        } = { resetFontStyles: true }
    ) {
        if (options.removeCss) {
            await this.page.evaluate(() => {
                const styles = document.querySelectorAll('style, link[rel="stylesheet"]');
                styles.forEach(style => style.remove());
            });
        }
        if (options.resetFontStyles ?? true) {
            await this.page.evaluate(() => {
                const elements = document.querySelectorAll('*');
                elements.forEach(el => {
                    (el as HTMLElement).style.fontWeight = 'normal';
                    (el as HTMLElement).style.fontStyle = 'normal';
                    (el as HTMLElement).style.fontFamily = 'sans-serif';
                    (el as HTMLElement).style.fontSize = '14px';
                });
            });
        }
        const screenshot = await this.page.screenshot({
            animations: "disabled",
            mask: options.mask,
        });
        await expect(screenshot).toMatchSnapshot(name, {
            maxDiffPixelRatio: 0.01,
            ...options,
        });
    }

    async toHaveLocatorScreenshot(
        locator: Locator,
        name: string | string[],
        options: {
            removeCss?: boolean;
            resetFontStyles?: boolean;
            maxDiffPixelRatio?: number;
            maxDiffPixels?: number;
            threshold?: number;
            mask?: Locator[];
        } = { resetFontStyles: true }
    ) {
        if (options.removeCss) {
            await this.page.evaluate(() => {
                const styles = document.querySelectorAll('style, link[rel="stylesheet"]');
                styles.forEach(style => style.remove());
            });
        }
        if (options.resetFontStyles ?? true) {
            await this.page.evaluate(() => {
                const elements = document.querySelectorAll('*');
                elements.forEach(el => {
                    (el as HTMLElement).style.fontWeight = 'normal';
                    (el as HTMLElement).style.fontStyle = 'normal';
                    (el as HTMLElement).style.fontFamily = 'Satoshi-Regular';
                    (el as HTMLElement).style.fontSize = '14px';
                });
            });
        }
        await locator.waitFor({ state: "visible" });
        await locator.waitFor({ state: "attached", timeout: 5000 });

        await this.page.waitForFunction(
            async (element) => {
                const rect = await element.getBoundingClientRect();
                return rect.height > 0 && rect.width > 0;
            },
            await locator.elementHandle()
        );

        const screenshot = await locator.screenshot({
            animations: "disabled",
            timeout: 10000,
            mask: options.mask,
        });
        await expect(screenshot).toMatchSnapshot(name, {
            maxDiffPixelRatio: 0.01,
            ...options,
        });
    }
}
