import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register.page';
import {
    invalidEmailData,
    passwordMismatchData,
    shortPasswordData,
    validRegistrationData
} from '../test-data/registration.data';

test.describe('User Registration', () => {

    let registerPage: RegisterPage;

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
        await registerPage.openRegistration();
    });

    test('TC02 - Successful registration with valid data', async ({ page }) => {
        await registerPage.fillForm(validRegistrationData());

        await registerPage.submit();

        await expect(registerPage.registerMessage).toHaveClass(/success/);
        await expect(registerPage.registerMessage).toHaveText(
            'Registration successful! Redirecting to login...'
        );
    });

    test('TC04 - Duplicate email registration should be blocked', async ({ page }) => {
        const duplicateEmail = `duplicate+${Date.now()}@mail.com`;

        await registerPage.fillForm(
            validRegistrationData({ email: duplicateEmail })
        );
        await registerPage.submit();

        await expect(page.getByText('Welcome Back')).toBeVisible();

        await registerPage.openRegistration();

        await registerPage.fillForm(
            validRegistrationData({ email: duplicateEmail })
        );

        await registerPage.submit();

        await expect(registerPage.registerMessage).toHaveText(
            'User with this email already exists',
            { timeout: 10000 }
        );
    });

    test('TC05 - Invalid email format should show inline validation error', async ({ page }) => {
        await registerPage.fillForm(
            invalidEmailData()
        );
        await registerPage.submit();


        await expect(
            page.getByText('Invalid email address', { exact: true })
        ).toBeVisible();
        await expect(
            page.getByRole('heading', { name: 'Create Account' })
        ).toBeVisible();
    });

    test('TC07 - Password shorter than 4 characters should show inline validation error', async ({ page }) => {
        await registerPage.fillForm(
            shortPasswordData()
        );
        await registerPage.submit();

        await expect(
            page.getByText('Password must be at least 4 characters', { exact: true })
        ).toBeVisible();
        await expect(
            page.getByRole('heading', { name: 'Create Account' })
        ).toBeVisible();
    });

    test('TC08 - Password and Confirm Password mismatch should be blocked (Known Issue)', async ({ page }) => {
        test.fail(true, 'Known Issue: registration succeeds even when Password and Confirm Password do not match.');

        await registerPage.fillForm(passwordMismatchData());
        await registerPage.submit();

        // Expected correct behavior: stay on registration page (no redirect) and show validation feedback.
        // Since app is buggy, this test is marked as expected to fail.
        await expect(page.getByRole('heading', { name: 'Create Account' })).toBeVisible();
        await expect(page.getByText('Welcome Back')).not.toBeVisible();
    });

    test('TC09 - Registration should be blocked if Terms and Conditions are not accepted (Known Issue)', async ({ page }) => {
        test.fail(true, 'Known Issue: Registration succeeds even when Terms and Conditions are not accepted.');

        await registerPage.fillForm(
            validRegistrationData({ agreeToTerms: false })
        );
        await registerPage.submit();

        // Expected correct behavior: stay on registration page
        // No redirect to login page
        await expect(page.getByRole('heading', { name: 'Create Account' })).toBeVisible();
        await expect(page.getByText('Welcome Back')).not.toBeVisible();
    });
});
