import { Locator, Page } from '@playwright/test';

export class RegisterPage {
    constructor(private readonly page: Page) {}

    private createNewAccountLink = this.page.getByRole('link', { name: 'Create New Account' });
    private createAccountBtn = this.page.getByRole('button', { name: 'Create Account' });
    private createAccountHeading = this.page.getByRole('heading', { name: 'Create Account' });

    private firstName = this.page.getByLabel('First Name');
    private lastName = this.page.getByLabel('Last Name');
    private email = this.page.getByLabel('Email Address');
    private phone = this.page.getByLabel('Phone Number');
    private street = this.page.getByLabel('Street Address');
    private city = this.page.getByLabel('City');
    private zip = this.page.getByLabel('ZIP Code');

    private password = this.page.getByLabel(/^Password$/);
    private confirmPassword = this.page.getByLabel(/^Confirm Password$/);

    private agreeToTerms = this.page.getByLabel('I agree to the Terms and Conditions');
    private subscribeToNewsletter = this.page.getByLabel('Subscribe to newsletter');


    readonly registerMessage = this.page.locator('#registerMessage');

    //Navigation
    async openRegistration() {
        await this.page.goto('/');
        await this.createNewAccountLink.click();
        await this.createAccountHeading.waitFor({ state: 'visible' });
    }

    //Actions
    async fillForm(data: Record<string, any>) {
        await this.firstName.fill(String(data.firstName));
        await this.lastName.fill(String(data.lastName));
        await this.email.fill(String(data.email));
        await this.phone.fill(String(data.phone));
        await this.street.fill(String(data.streetAddress));
        await this.city.fill(String(data.city));
        await this.zip.fill(String(data.zipCode));
        await this.password.fill(String(data.password));
        await this.confirmPassword.fill(String(data.confirmPassword));

        if (data.agreeToTerms) {
            await this.agreeToTerms.check();
        } else {
            await this.agreeToTerms.uncheck();
        }

        if (data.subscribeToNewsletter) {
            await this.subscribeToNewsletter.check();
        } else {
            await this.subscribeToNewsletter.uncheck();
        }
    }

    async submit() {
        await this.createAccountBtn.click();
    }
}
