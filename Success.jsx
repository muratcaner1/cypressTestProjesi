import React from 'react'
import { Button } from 'reactstrap'
import { useNavigate } from 'react-router-dom'

export default function Success() {
  const navigate = useNavigate()

  return (
    <div className="success-container">
      <h1 className="text-success mb-4">✓ Login Successful!</h1>
      <p className="mb-4">You have successfully logged in.</p>
      <Button color="primary" onClick={() => navigate('/')}>
        Back to Login
      </Button>
    </div>
  )
}
