# Locastic Project – QA Automation Assignment

## Overview

This project contains manual and automated testing deliverables for the user registration feature of the provided web application:

https://qa-test-web-app.vercel.app/index.html

Automation is implemented using Playwright with a Page Object Model (POM) structure and risk-based test selection.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js

Test execution is configured for:

- Chromium
- Firefox
- WebKit

---

## Project Structure

```
locastic-project/
│
├── pages/         
├── test-data/       
├── tests/          
├── playwright.config.ts
├── package.json
```

---

## Installation

1. Clone the repository:
```
git clone <repository-url>
cd locastic-project
```

2. Install dependencies:

```
npm install
```

3. Install Playwright browsers (if not already installed):
```
npx playwright install
```

---

## Running Tests

Run all tests:
```
npx playwright test
```

Run tests in headed mode:
```
npx playwright test --headed
```

Run tests for a specific browser:
```
npx playwright test --project=chromium
```

---

## Automation Strategy

The automated test suite follows a risk-based approach and focuses on:

- Core registration flow
- Client-side validation
- Server-side validation
- Business rule enforcement

Known functional issues are documented and marked appropriately within the test suite.

---

## Notes

- Some scenarios are marked as expected failures due to identified application defects.
- Duplicate email handling may occasionally demonstrate inconsistent behavior due to application-side instability.
- Manual testing documentation and detailed bug reports are included in the accompanying Test Report.
