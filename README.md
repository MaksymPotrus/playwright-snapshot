Template Project — UI Automation with Playwright
Overview

This project is a UI automation framework built with Playwright and TypeScript. It allows you to test web applications for different user roles across multiple environments (development, staging, production). The framework uses:
- Page Object Model (POM) for page and component abstraction
- Role-based testing with test tags
- Environment configuration through .env files or command-line variables
- Screenshots and visual regression testing

Table of Contents
1 Setup
2 Environment Configuration
3 Running Tests
4 Screenshot & Visual Testing
5 Best Practices


Setup

Install dependencies:
- npm install

Install browsers for Playwright:
- npx playwright install


Environment Configuration
The project uses environment variables to store credentials, user roles, and environment selection. You can configure them via .env files:

Example .env:
ENV=prod
USER_ROLE=USER
EMAIL=standard_user
PASSWORD=secret_sauce


You can also pass variables directly in the command line:
ENV=prod USER_ROLE=USER EMAIL=standard_user PASSWORD=secret_sauce npx playwright test --grep @USER

Running Tests
All tests are tagged by user role and filtered using --grep. Examples:

# Run all USER tests in prod
npm run test:prod_user

# Run all tests
npx playwright test

Scripts in package.json:
"scripts": {
"test:prod_user": "cross-env ENV=prod USER_ROLE=USER EMAIL=standard_user PASSWORD=secret_sauce npx playwright test --grep @USER",
}

Screenshot & Visual Testing

The project supports visual regression testing:

toHaveScreenshot(name, options) — screenshot the full page

toHaveLocatorScreenshot(locator, name, options) — screenshot a specific element

Screenshots are saved in /screenshots/ and compared against the baseline. You can configure:

export const ScreenshotConfigs = {
AdminPage: {
Default: { name: 'admin/admin-page.png', maxDiffPixelRatio: 0.09 }
},
MainPage: {
Header: { name: 'main/header.png', maxDiffPixelRatio: 0.05 }
}
};

Best Practices
- Use Page Object Model for all pages and components
- Tag tests by user role to filter them easily
- Store all sensitive data in .env or CI environment variables
- Use ElementActions helper for clicks, fills, and assertions
- Use toHaveScreenshot for stable visual regression testing



Test Case ID: TC-1
Test Case Name: Verify Header for Standard User

| Step | Action | Data | Expected Result |
 |------|--------|------|-----------------|
| 1 | Open the login page | https://www.saucedemo.com | Login page is displayed |
| 2 | Perform login | Email: standard_user Password: secret_sauce | User is successfully logged in and redirected to the main page https://www.saucedemo.com/inventory.html |
| 3 | Verify all elements in the header component | N/A | All header elements are visible: burger menu button, Swag Labs title, cart button |
| 4 | Compare the main page screenshot with the reference | Reference screenshot | The screenshots match |
