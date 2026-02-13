export function validRegistrationData(overrides: Record<string, any> = {}): Record<string, any> {
    return {
        firstName: 'Ivona',
        lastName: 'Ilic',
        email: `ivona+${Date.now()}@mail.com`,
        phone: '0912345678',
        streetAddress: 'Street 13',
        city: 'Split',
        zipCode: 21000,
        password: 'pass1234',
        confirmPassword: 'pass1234',
        agreeToTerms: true,
        subscribeToNewsletter: true,
        ...overrides,
    };
}

export function invalidEmailData(overrides: Record<string, any> = {}): Record<string, any> {
    return validRegistrationData({
        email: 'testmail.com',
        ...overrides,
    });
}

export function shortPasswordData(overrides: Record<string, any> = {}): Record<string, any> {
    return validRegistrationData({
        password: 'pas',
        confirmPassword: 'pas',
        ...overrides,
    });
}

export function passwordMismatchData(overrides: Record<string, any> = {}): Record<string, any> {
    return validRegistrationData({
        password: 'pass1234',
        confirmPassword: 'DIFFERENT123',
        ...overrides,
    });
}
