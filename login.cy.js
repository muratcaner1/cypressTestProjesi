describe('Login Form Tests', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  // Test 1: Successful form submission
  it('should submit the form when it is successfully completed and navigate to success page', () => {
    // Fill in valid email
    cy.get('[data-cy="email-input"]').type('test@example.com')
    
    // Fill in strong password (meets all requirements)
    cy.get('[data-cy="password-input"]').type('Test123!@#')
    
    // Accept terms
    cy.get('[data-cy="terms-checkbox"]').check()
    
    // Button should be enabled
    cy.get('[data-cy="submit-button"]').should('not.be.disabled')
    
    // Submit form
    cy.get('[data-cy="submit-button"]').click()
    
    // Should navigate to success page
    cy.url().should('include', '/success')
    cy.contains('Login Successful')
  })

  // Test 2: Email entered incorrectly
  it('should show 1 error message when email is incorrect and button is disabled', () => {
    // Enter invalid email
    cy.get('[data-cy="email-input"]').type('invalidemail')
    
    // Enter valid password
    cy.get('[data-cy="password-input"]').type('Test123!@#')
    
    // Accept terms
    cy.get('[data-cy="terms-checkbox"]').check()
    
    // Check that 1 error message appears
    cy.get('[data-cy="email-error"]').should('be.visible')
    cy.get('[data-cy="email-error"]').should('contain', 'Please enter a valid email address')
    
    // Password error should not be visible
    cy.get('[data-cy="password-error"]').should('not.exist')
    
    // Button should be disabled
    cy.get('[data-cy="submit-button"]').should('be.disabled')
  })

  // Test 3: Email and password are incorrect
  it('should show 2 error messages when email and password are incorrect', () => {
    // Enter invalid email
    cy.get('[data-cy="email-input"]').type('invalidemail')
    
    // Enter weak password
    cy.get('[data-cy="password-input"]').type('weak')
    
    // Accept terms
    cy.get('[data-cy="terms-checkbox"]').check()
    
    // Check that 2 error messages appear
    cy.get('[data-cy="email-error"]').should('be.visible')
    cy.get('[data-cy="password-error"]').should('be.visible')
    
    // Check password error message appears
    cy.get('[data-cy="password-error"]').should('contain', 'Password must be at least 8 characters')
    
    // Button should be disabled
    cy.get('[data-cy="submit-button"]').should('be.disabled')
  })

  // Test 4: Email and password are correct but terms not accepted
  it('should keep button disabled when email and password are correct but terms not accepted', () => {
    // Enter valid email
    cy.get('[data-cy="email-input"]').type('test@example.com')
    
    // Enter strong password
    cy.get('[data-cy="password-input"]').type('Test123!@#')
    
    // Do NOT check terms
    
    // No error messages should appear
    cy.get('[data-cy="email-error"]').should('not.exist')
    cy.get('[data-cy="password-error"]').should('not.exist')
    
    // Button should still be disabled
    cy.get('[data-cy="submit-button"]').should('be.disabled')
  })

  // Additional test: Check that button becomes enabled when all validations pass
  it('should enable button when all validations pass', () => {
    // Initially button should be disabled
    cy.get('[data-cy="submit-button"]').should('be.disabled')
    
    // Enter valid email
    cy.get('[data-cy="email-input"]').type('test@example.com')
    cy.get('[data-cy="submit-button"]').should('be.disabled')
    
    // Enter strong password
    cy.get('[data-cy="password-input"]').type('Test123!@#')
    cy.get('[data-cy="submit-button"]').should('be.disabled')
    
    // Accept terms
    cy.get('[data-cy="terms-checkbox"]').check()
    
    // Now button should be enabled
    cy.get('[data-cy="submit-button"]').should('not.be.disabled')
  })
})
