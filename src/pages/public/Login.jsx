import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../api/authApi'
import { setAuth } from '../../api/authStorage'
import { isValidEmail, validateRequired, sanitizeInput } from '../../utils/validation'
import { showSuccessToast, showErrorToast } from '../../utils/toast'
import { TOAST_MESSAGES } from '../../constants/api'

/**
 * Login page component for customer authentication
 * Handles user login with form validation and error handling
 */
export default function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  /**
   * Validates the login form
   * @returns {boolean} - True if form is valid
   */
  const validateForm = () => {
    const newErrors = {}

    // Email validation
    const emailValidation = validateRequired(formData.email, 'Email')
    if (!emailValidation.isValid) {
      newErrors.email = emailValidation.message
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Password validation
    const passwordValidation = validateRequired(formData.password, 'Password')
    if (!passwordValidation.isValid) {
      newErrors.password = passwordValidation.message
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  /**
   * Handles form submission
   * @param {Event} e - Form submission event
   */
  const onSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    try {
      const sanitizedData = {
        email: sanitizeInput(formData.email.toLowerCase()),
        password: formData.password
      }

      const data = await login(sanitizedData)

      if (data.role !== 'CUSTOMER') {
        showErrorToast('Please use admin login for admin accounts')
        return
      }

      setAuth(data)
      showSuccessToast(TOAST_MESSAGES.LOGIN_SUCCESS)
      navigate('/products')

    } catch (err) {
      const errorMessage = err?.response?.data?.message || TOAST_MESSAGES.LOGIN_ERROR
      showErrorToast(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  /**
   * Handles input field changes
   * @param {Event} e - Input change event
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="col-md-5">
        <div className="ss-card p-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-primary">Welcome Back</h2>
            <p className="ss-muted">Sign in to your account</p>
          </div>

          <form onSubmit={onSubmit} noValidate>
            {/* Email Field */}
            <div className="mb-3">
              <label htmlFor="email" className="form-label small fw-bold text-secondary">EMAIL ADDRESS</label>
              <input
                type="email"
                className={`form-control form-control-lg bg-light border-0 ${errors.email ? 'is-invalid' : ''}`}
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="name@example.com"
                disabled={loading}
              />
              {errors.email && (
                <div className="invalid-feedback">
                  {errors.email}
                </div>
              )}
            </div>

            {/* Password Field */}
            <div className="mb-4">
              <label htmlFor="password" className="form-label small fw-bold text-secondary">PASSWORD</label>
              <input
                type="password"
                className={`form-control form-control-lg bg-light border-0 ${errors.password ? 'is-invalid' : ''}`}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                disabled={loading}
              />
              {errors.password && (
                <div className="invalid-feedback">
                  {errors.password}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary w-100 btn-lg mb-3"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Register Link */}
          <div className="text-center">
            <p className="mb-0 text-muted">
              nNew user?{' '}
              <Link to="/register" className="text-primary text-decoration-none fw-bold">
                Create an account
              </Link>
            </p>
            <p className="mb-0 mt-3 pt-3 border-top">
              <Link to="/" className="text-secondary text-decoration-none small">
                Back to Home
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
