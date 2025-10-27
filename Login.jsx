import React, { useState, useEffect } from 'react'
import { Form, FormGroup, Label, Input, Button, FormFeedback } from 'reactstrap'
import { useNavigate } from 'react-router-dom'

const initialForm = {
  email: '',
  password: '',
  terms: false,
}

const errorMessages = {
  email: 'Please enter a valid email address',
  password: 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character',
}

export default function Login() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({
    email: false,
    password: false,
  })
  const [isValid, setIsValid] = useState(false)
  const navigate = useNavigate()

  // Email validation
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Strong password validation: at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
  const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    return passwordRegex.test(password)
  }

  // Validate form on every change
  useEffect(() => {
    const emailValid = validateEmail(form.email)
    const passwordValid = validatePassword(form.password)
    const termsAccepted = form.terms

    setErrors({
      email: form.email.length > 0 && !emailValid,
      password: form.password.length > 0 && !passwordValid,
    })

    setIsValid(emailValid && passwordValid && termsAccepted)
  }, [form])

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isValid) {
      navigate('/success')
    }
  }

  return (
    <div className="login-container">
      <h2 className="text-center mb-4">Login</h2>
      <Form onSubmit={handleSubmit} data-cy="login-form">
        <FormGroup>
          <Label for="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            invalid={errors.email}
            data-cy="email-input"
          />
          {errors.email && (
            <FormFeedback data-cy="email-error">{errorMessages.email}</FormFeedback>
          )}
        </FormGroup>
        <FormGroup>
          <Label for="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            invalid={errors.password}
            data-cy="password-input"
          />
          {errors.password && (
            <FormFeedback data-cy="password-error">{errorMessages.password}</FormFeedback>
          )}
        </FormGroup>
        <FormGroup check className="mb-3">
          <Input
            id="terms"
            name="terms"
            type="checkbox"
            checked={form.terms}
            onChange={handleChange}
            data-cy="terms-checkbox"
          />
          <Label for="terms" check>
            I accept the terms and conditions
          </Label>
        </FormGroup>
        <Button 
          color="primary" 
          type="submit" 
          block 
          disabled={!isValid}
          data-cy="submit-button"
        >
          Login
        </Button>
      </Form>
    </div>
  )
}
