# Login Form with Cypress Tests

A React login form application with validation and Cypress E2E tests.

## Features

- Email validation (valid email format)
- Strong password validation (regex: 8+ chars, uppercase, lowercase, number, special char)
- Terms acceptance checkbox
- Button disabled until all validations pass
- Success page after login
- Comprehensive Cypress tests

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Run Cypress tests:
```bash
# Open Cypress UI
npm run cypress:open

# Run Cypress headless
npm run cypress:run
```

## Test Scenarios

### a) Successful form submission
- Fill valid email, strong password, accept terms
- Button enabled
- Navigate to success page

### b) Error scenarios
1. **Invalid email**: 1 error message appears, button disabled
2. **Invalid email + weak password**: 2 error messages appear, button disabled  
3. **Valid inputs but terms not accepted**: No errors, button disabled

## Password Requirements
- At least 8 characters
- One uppercase letter
- One lowercase letter
- One number
- One special character (@$!%*?&)

Example valid password: `Test123!@#`
