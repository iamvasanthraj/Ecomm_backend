/**
 * Validation utilities for form inputs
 * Common validation functions used throughout the application
 */

/**
 * Validates email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates password strength
 * @param {string} password - Password to validate
 * @returns {object} - Validation result with isValid and message
 */
export const validatePassword = (password) => {
  if (!password || password.length < 6) {
    return {
      isValid: false,
      message: 'Password must be at least 6 characters long'
    };
  }
  
  if (!/(?=.*[a-z])/.test(password)) {
    return {
      isValid: false,
      message: 'Password must contain at least one lowercase letter'
    };
  }
  
  if (!/(?=.*[A-Z])/.test(password)) {
    return {
      isValid: false,
      message: 'Password must contain at least one uppercase letter'
    };
  }
  
  if (!/(?=.*\d)/.test(password)) {
    return {
      isValid: false,
      message: 'Password must contain at least one number'
    };
  }
  
  return {
    isValid: true,
    message: 'Password is valid'
  };
};

/**
 * Validates required field
 * @param {string} value - Value to check
 * @param {string} fieldName - Name of the field for error message
 * @returns {object} - Validation result
 */
export const validateRequired = (value, fieldName) => {
  if (!value || value.trim() === '') {
    return {
      isValid: false,
      message: `${fieldName} is required`
    };
  }
  
  return {
    isValid: true,
    message: ''
  };
};

/**
 * Validates phone number
 * @param {string} phone - Phone number to validate
 * @returns {object} - Validation result
 */
export const validatePhone = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    return {
      isValid: false,
      message: 'Phone number must be exactly 10 digits'
    };
  }
  
  return {
    isValid: true,
    message: 'Phone number is valid'
  };
};

/**
 * Validates product price
 * @param {number} price - Price to validate
 * @returns {object} - Validation result
 */
export const validatePrice = (price) => {
  if (price <= 0) {
    return {
      isValid: false,
      message: 'Price must be greater than 0'
    };
  }
  
  if (price > 999999) {
    return {
      isValid: false,
      message: 'Price cannot exceed 999,999'
    };
  }
  
  return {
    isValid: true,
    message: 'Price is valid'
  };
};

/**
 * Validates product stock quantity
 * @param {number} stock - Stock quantity to validate
 * @returns {object} - Validation result
 */
export const validateStock = (stock) => {
  if (stock < 0) {
    return {
      isValid: false,
      message: 'Stock cannot be negative'
    };
  }
  
  if (stock > 10000) {
    return {
      isValid: false,
      message: 'Stock cannot exceed 10,000'
    };
  }
  
  return {
    isValid: true,
    message: 'Stock is valid'
  };
};

/**
 * Sanitizes input by removing HTML tags and extra whitespace
 * @param {string} input - Input to sanitize
 * @returns {string} - Sanitized input
 */
export const sanitizeInput = (input) => {
  if (!input) return '';
  
  // Remove HTML tags
  const withoutHTML = input.replace(/<[^>]*>/g, '');
  
  // Remove extra whitespace
  const trimmed = withoutHTML.trim();
  
  // Replace multiple spaces with single space
  const normalized = trimmed.replace(/\s+/g, ' ');
  
  return normalized;
};

/**
 * Validates form fields based on rules
 * @param {object} formData - Form data object
 * @param {object} validationRules - Validation rules object
 * @returns {object} - Validation errors object
 */
export const validateForm = (formData, validationRules) => {
  const errors = {};
  
  Object.keys(validationRules).forEach(field => {
    const rules = validationRules[field];
    const value = formData[field];
    
    // Check if field is required
    if (rules.required && (!value || value.trim() === '')) {
      errors[field] = rules.requiredMessage || `${field} is required`;
      return;
    }
    
    // Skip other validations if field is empty and not required
    if (!value || value.trim() === '') return;
    
    // Apply specific validations
    if (rules.email && !isValidEmail(value)) {
      errors[field] = rules.emailMessage || 'Invalid email format';
    }
    
    if (rules.password) {
      const passwordValidation = validatePassword(value);
      if (!passwordValidation.isValid) {
        errors[field] = passwordValidation.message;
      }
    }
    
    if (rules.phone) {
      const phoneValidation = validatePhone(value);
      if (!phoneValidation.isValid) {
        errors[field] = phoneValidation.message;
      }
    }
    
    if (rules.price) {
      const priceValidation = validatePrice(parseFloat(value));
      if (!priceValidation.isValid) {
        errors[field] = priceValidation.message;
      }
    }
    
    if (rules.stock) {
      const stockValidation = validateStock(parseInt(value));
      if (!stockValidation.isValid) {
        errors[field] = stockValidation.message;
      }
    }
    
    if (rules.minLength && value.length < rules.minLength) {
      errors[field] = rules.minLengthMessage || `${field} must be at least ${rules.minLength} characters`;
    }
    
    if (rules.maxLength && value.length > rules.maxLength) {
      errors[field] = rules.maxLengthMessage || `${field} cannot exceed ${rules.maxLength} characters`;
    }
  });
  
  return errors;
};
