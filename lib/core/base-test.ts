import { test as base } from '@playwright/test';
import {LoginPage} from "../../page-objects/pages/login.page";

type Fixtures = {
    loginPage: LoginPage;
};

export const test = base.extend<Fixtures>({
    loginPage: async ({ page }, use) => {
        await use(await new LoginPage(page).init());
    },
});

export { expect } from '@playwright/test';
