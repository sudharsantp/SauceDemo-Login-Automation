# Sauce Demo Login Automation

Shramii QA assignment - Task 6 (optional).

## Objective

Automate three login scenarios on the public practice website
https://www.saucedemo.com/ using Playwright and JavaScript.

## Test cases

| ID | Scenario | Expected result |
|---|---|---|
| TC-01 | Login as standard_user with the public correct password | Products page opens at /inventory.html |
| TC-02 | Login as locked_out_user with the public correct password | Login remains blocked; error: Epic sadface: Sorry, this user has been locked out. |
| TC-03 | Login as standard_user with an incorrect password | Login remains blocked; error: Epic sadface: Username and password do not match any user in this service |

Both negative tests check the complete error message, and verify that the login page remains accessible without navigating to the inventory page.

## Requirements

- Node.js 20 or newer and npm
- Internet access to Sauce Demo and the npm registry for installation
- Chromium (installed by Playwright)

## Setup and execution

Open a terminal in the project folder:

```bash
npm install
npx playwright install chromium
npm test
```

To watch the browser while the tests run:

```bash
npm run test:headed
```

To view the generated HTML report:

```bash
npm run report
```

The terminal displays pass/fail results for all three cases. On failure, the HTML report includes available screenshot and trace evidence.

## Project structure

- `tests/login.spec.js`: the three login tests
- `playwright.config.js`: shared browser and test runner configuration
- `package.json`: dependency and run commands

## Scope and assumptions

This is an ordinary-user login test of the public Sauce Demo practice site only.
The usernames and correct password are public demo credentials shown on the
site's login page. The wrong password is made up. No live Shramii service,
personal account or load/security testing is used. Each test runs in a new
browser context; the configured runner uses one worker and no retries.

AI assistance was used to draft the test script and README. The candidate should
run the tests and review the results before submission. Only actual execution
results should be reported as pass or fail.
