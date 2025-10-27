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

## Git Commits

This project requires at least 4 commits:
1. Initial project setup
2. Login and Success pages complete
3. Form validations added
4. Cypress tests added

## GitHub Setup

1. Create a new public repository on GitHub
2. Initialize git and push:

```bash
git init
git add .
git commit -m "Initial project setup"

# Create Login and Success pages
git add src/components/
git commit -m "Add Login and Success pages"

# Add validations
git add src/components/Login.jsx
git commit -m "Add form validations"

# Add tests
git add cypress/
git commit -m "Add Cypress tests"

git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/login-form-cypress-project.git
git push -u origin main
```

3. Update `index.js` with your GitHub repository URL

## Project Structure

```
login-project/
├── cypress/
│   ├── e2e/
│   │   └── login.cy.js
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   └── Success.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── index.js (with GitHub URL)
├── package.json
├── vite.config.js
└── cypress.config.js
```
