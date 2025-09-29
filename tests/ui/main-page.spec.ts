import {Tag} from "../../constant/test-tags.constant";
import {test} from "../../lib/core/base-test";
import {AppConfig} from "../../configs/app-config";
import {ScreenshotConfigs} from "../../constant/screenshot-configs.constant";

test.describe(`Main page`, () => {
    test(`Verify header for standard_user`, {
        tag: [Tag.User],
    }, async ({loginPage}) => {
        await loginPage.open();
        await loginPage.login(
            AppConfig.credentials.email,
            AppConfig.credentials.password
        );
        await loginPage.headerComponent.allElementsVisible();
        await loginPage.toHaveScreenshot(ScreenshotConfigs.MainPage.Default.name, {
            maxDiffPixelRatio: ScreenshotConfigs.MainPage.Default.maxDiffPixelRatio,
            mask: [
                loginPage.cardDesc,
                loginPage.cardPrice,
            ]
        });
    });
});