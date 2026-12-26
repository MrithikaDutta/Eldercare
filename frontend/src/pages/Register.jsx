
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Users,
  HeartHandshake,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  LoaderCircle
} from 'lucide-react';

import './Auth.css';
import './Register.css';

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost:8000/api'
).replace(/\/+$/, '');

const initialForm = {
  username: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
};


/* =====================================
   REUSABLE INPUT COMPONENT
===================================== */

function RegisterField({
  name,
  label,
  type = 'text',
  icon: Icon,
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  hint,
  passwordVisible,
  onTogglePassword
}) {
  return (
    <div className="ec-auth-field">

      <label htmlFor={name}>
        {label}
      </label>

      <div
        className={`ec-auth-input ${
          error ? 'ec-input-error' : ''
        }`}
      >

        <Icon size={20} aria-hidden="true" />

        <input
          id={name}
          name={name}
          type={
            onTogglePassword
              ? passwordVisible
                ? 'text'
                : 'password'
              : type
          }
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          aria-invalid={!!error}
          aria-describedby={
            [
              hint ? `${name}-hint` : '',
              error ? `${name}-error` : ''
            ].filter(Boolean).join(' ') || undefined
          }
        />

        {onTogglePassword && (
          <button
            type="button"
            className="ec-password-toggle"
            onClick={onTogglePassword}
            aria-label={
              `${passwordVisible ? 'Hide' : 'Show'} ${label.toLowerCase()}`
            }
          >
            {passwordVisible
              ? <EyeOff size={20} />
              : <Eye size={20} />
            }
          </button>
        )}

      </div>

      {hint && (
        <small
          id={`${name}-hint`}
          className="ec-register-hint"
        >
          {hint}
        </small>
      )}

      {error && (
        <span
          id={`${name}-error`}
          className="ec-auth-error"
          role="alert"
        >
          {error}
        </span>
      )}

    </div>
  );
}


/* =====================================
   REGISTRATION PAGE
===================================== */

const Register = () => {

  const navigate = useNavigate();

  const [role, setRole] = useState(null);

  const [formData, setFormData] = useState(initialForm);

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [errors, setErrors] = useState({});

  const [isLoading, setIsLoading] = useState(false);

  const [registered, setRegistered] = useState(false);


  /* ACCOUNT TYPE SELECTION */

  const selectRole = (selectedRole) => {
    setRole(selectedRole);
    setErrors({});
  };

  const changeRole = () => {
    setRole(null);
    setErrors({});
  };


  /* INPUT HANDLING */

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: '',
      ...(name === 'password'
        ? { confirmPassword: '' }
        : {}),
      submit: ''
    }));
  };


  /* FORM VALIDATION */

  const validateForm = () => {

    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Please enter a username.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (role === 'service_provider') {

      const phone = formData.phone.replace(/[\s()-]/g, '');

      if (!phone) {
        newErrors.phone = 'Please enter your phone number.';
      } else if (!/^\+?\d{7,15}$/.test(phone)) {
        newErrors.phone = 'Please enter a valid phone number.';
      }

    }

    if (!formData.password) {

      newErrors.password = 'Please create a password.';

    } else if (formData.password.length < 8) {

      newErrors.password =
        'Your password must contain at least 8 characters.';

    }

    if (!formData.confirmPassword) {

      newErrors.confirmPassword =
        'Please confirm your password.';

    } else if (
      formData.password !== formData.confirmPassword
    ) {

      newErrors.confirmPassword =
        'Your passwords do not match.';

    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };


  /* DJANGO API REGISTRATION */

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (isLoading || !role || !validateForm()) return;

    setIsLoading(true);

    try {

      const payload = {
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        user_type: role
      };

      if (role === 'service_provider') {

        payload.phone = formData.phone.replace(/[\s()-]/g, '');

      }

      const response = await fetch(
        `${API_BASE}/accounts/register/`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify(payload)
        }
      );

      const data = await response.json().catch(() => null);


      /* HANDLE DJANGO VALIDATION ERRORS */

      if (!response.ok) {

        const serverErrors = {};

        if (response.status === 400) {

          const details = data?.errors || data || {};

          ['username', 'email', 'phone', 'password'].forEach(
            (field) => {

              if (typeof details[field] === 'string') {

                serverErrors[field] = details[field];

              } else if (Array.isArray(details[field])) {

                serverErrors[field] = details[field]
                  .filter((item) => typeof item === 'string')
                  .join(' ');

              }

            }
          );

        }

        if (Object.keys(serverErrors).length > 0) {

          setErrors(serverErrors);
          return;

        }

        if (response.status === 429) {

          throw new Error(
            'Too many attempts. Please try again later.'
          );

        }

        if (response.status >= 500) {

          throw new Error(
            'The server is unavailable. Please try again later.'
          );

        }

        throw new Error(
          typeof data?.detail === 'string'
            ? data.detail
            : 'Unable to create your account. Please check your information.'
        );

      }


      /* PRESERVE EXISTING JWT AUTHENTICATION */

      if (
        typeof data?.tokens?.access === 'string' &&
        typeof data?.tokens?.refresh === 'string' &&
        data.tokens.access &&
        data.tokens.refresh
      ) {

        localStorage.setItem(
          'access',
          data.tokens.access
        );

        localStorage.setItem(
          'refresh',
          data.tokens.refresh
        );

        if (data.user) {

          localStorage.setItem(
            'user',
            JSON.stringify(data.user)
          );

        } else {

          localStorage.removeItem('user');

        }

        navigate('/dashboard', { replace: true });

      } else {

        // Account created without automatic login.
        // Allow the user to sign in manually.

        setRegistered(true);

        setFormData(initialForm);

      }

    } catch (error) {

      setErrors({
        submit:
          error instanceof TypeError
            ? 'Cannot connect to the server. Please try again.'
            : error.message || 'Registration failed.'
      });

    } finally {

      setIsLoading(false);

    }

  };


  /* PAGE INTERFACE */

  return (

    <main className="ec-auth-page ec-register-page">

      <div className="ec-auth-layout">

        <section
          className="ec-auth-form-panel"
          aria-labelledby="register-heading"
        >

          <Link
            to="/"
            className="ec-auth-brand"
            aria-label="ElderCare home"
          >
            <img
              src="/eldercare-brand.png"
              alt="ElderCare"
            />
          </Link>


          {/* SUCCESS MESSAGE */}

          {registered ? (

            <div className="ec-register-success">

              <CheckCircle
                size={52}
                aria-hidden="true"
              />

              <h1 id="register-heading">
                Account created!
              </h1>

              <p role="status">
                Your account has been created.
                Sign in to continue.
              </p>

              <Link
                to="/login"
                className="ec-auth-submit"
              >
                Sign in
                <ArrowRight size={20} />
              </Link>

            </div>

          ) : (

            <>

              {/* STEP INDICATOR */}

              <div className="ec-register-progress">

                <div className="ec-register-progress-label">

                  <span>
                    STEP {role ? '2' : '1'} OF 2
                  </span>

                  <span>
                    {role ? 'Your details' : 'Account type'}
                  </span>

                </div>

                <div
                  className="ec-register-progress-track"
                  aria-hidden="true"
                >
                  <span className="is-complete"></span>

                  <span
                    className={role ? 'is-complete' : ''}
                  ></span>
                </div>

              </div>


              {/* STEP 1 — CHOOSE ROLE */}

              {!role ? (

                <>

                  <div className="ec-auth-heading">

                    <h1 id="register-heading">
                      Let's get started.
                    </h1>

                    <p>
                      How would you like to use ElderCare?
                    </p>

                  </div>

                  <div className="ec-role-options">

                    <button
                      type="button"
                      className="ec-role-card"
                      onClick={() => selectRole('customer')}
                    >

                      <div className="ec-role-icon">
                        <Users
                          size={28}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="ec-role-content">

                        <strong>
                          Find a companion
                        </strong>

                        <span>
                          For myself or someone I love.
                        </span>

                      </div>

                      <ArrowRight
                        size={22}
                        aria-hidden="true"
                      />

                    </button>


                    <button
                      type="button"
                      className="ec-role-card"
                      onClick={() =>
                        selectRole('service_provider')
                      }
                    >

                      <div className="ec-role-icon">

                        <HeartHandshake
                          size={28}
                          aria-hidden="true"
                        />

                      </div>

                      <div className="ec-role-content">

                        <strong>
                          Become a companion
                        </strong>

                        <span>
                          Offer companionship and everyday
                          assistance.
                        </span>

                      </div>

                      <ArrowRight
                        size={22}
                        aria-hidden="true"
                      />

                    </button>

                  </div>

                </>

              ) : (

                <>

                  {/* STEP 2 — ACCOUNT DETAILS */}

                  <div className="ec-selected-role">

                    <span>
                      {role === 'customer'
                        ? 'Customer account'
                        : 'Companion account'
                      }
                    </span>

                    <button
                      type="button"
                      onClick={changeRole}
                      disabled={isLoading}
                    >
                      Change
                    </button>

                  </div>

                  <div className="ec-auth-heading">

                    <h1 id="register-heading">
                      Create your account.
                    </h1>

                    <p>
                      Enter your details to join ElderCare.
                    </p>

                  </div>

                  <form
                    className="ec-auth-form"
                    onSubmit={handleSubmit}
                    noValidate
                    aria-busy={isLoading}
                  >

                    <RegisterField
                      name="username"
                      label="Username"
                      icon={User}
                      value={formData.username}
                      onChange={handleChange}
                      error={errors.username}
                      placeholder="Choose a username"
                      autoComplete="username"
                    />


                    <RegisterField
                      name="email"
                      label="Email address"
                      icon={Mail}
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                      placeholder="Enter your email address"
                      autoComplete="email"
                    />


                    {role === 'service_provider' && (

                      <RegisterField
                        name="phone"
                        label="Phone number"
                        icon={Phone}
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        error={errors.phone}
                        placeholder="01XXXXXXXXX"
                        autoComplete="tel"
                        hint="You can also use the +880 format."
                      />

                    )}


                    <RegisterField
                      name="password"
                      label="Password"
                      icon={Lock}
                      value={formData.password}
                      onChange={handleChange}
                      error={errors.password}
                      placeholder="Create a password"
                      autoComplete="new-password"
                      hint="Use at least 8 characters. A longer, unique password is better."
                      passwordVisible={showPassword}
                      onTogglePassword={() =>
                        setShowPassword((prev) => !prev)
                      }
                    />


                    <RegisterField
                      name="confirmPassword"
                      label="Confirm password"
                      icon={Lock}
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      error={errors.confirmPassword}
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                      passwordVisible={showConfirmPassword}
                      onTogglePassword={() =>
                        setShowConfirmPassword(
                          (prev) => !prev
                        )
                      }
                    />


                    {role === 'service_provider' && (

                      <div className="ec-register-notice">

                        <AlertCircle
                          size={22}
                          aria-hidden="true"
                        />

                        <p>
                          ElderCare is intended for non-medical
                          companionship and everyday support.
                          Account creation does not establish
                          your identity or professional qualifications.
                        </p>

                      </div>

                    )}


                    {errors.submit && (

                      <div
                        className="ec-auth-alert"
                        role="alert"
                      >

                        <AlertCircle
                          size={20}
                          aria-hidden="true"
                        />

                        <span>{errors.submit}</span>

                      </div>

                    )}


                    <button
                      type="submit"
                      className="ec-auth-submit"
                      disabled={isLoading}
                    >

                      {isLoading ? (

                        <>

                          <LoaderCircle
                            size={20}
                            className="ec-auth-spinner"
                            aria-hidden="true"
                          />

                          Creating account...

                        </>

                      ) : (

                        <>

                          Create account

                          <ArrowRight
                            size={20}
                            aria-hidden="true"
                          />

                        </>

                      )}

                    </button>

                    <button
                      type="button"
                      className="ec-register-back"
                      onClick={changeRole}
                      disabled={isLoading}
                    >

                      <ArrowLeft size={18} />

                      Back to account types

                    </button>

                  </form>

                </>

              )}


              <div className="ec-auth-switch">

                <p>Already have an account?</p>

                <Link to="/login">
                  Sign in
                </Link>

              </div>

              <Link
                to="/"
                className="ec-auth-back"
              >
                ← Back to homepage
              </Link>

            </>

          )}

        </section>


        {/* BRAND INFORMATION PANEL */}

        <aside className="ec-auth-visual">

          <div className="ec-auth-visual-content">

            <div className="ec-auth-visual-icon">

              <HeartHandshake
                size={42}
                strokeWidth={1.6}
                aria-hidden="true"
              />

            </div>

            <span className="ec-auth-visual-label">

              CARE. CONNECTION. COMPANIONSHIP.

            </span>

            <h2>

              Meaningful connections.
              Better everyday moments.

            </h2>

            <p>

              Whether you are looking for companionship
              or offering your time to others, ElderCare
              brings people together.

            </p>

            <div className="ec-auth-features">

              <div>

                <CheckCircle size={22} aria-hidden="true" />

                <span>Companionship with dignity</span>

              </div>

              <div>

                <CheckCircle size={22} aria-hidden="true" />

                <span>Everyday human connection</span>

              </div>

              <div>

                <CheckCircle size={22} aria-hidden="true" />

                <span>A simpler digital experience</span>

              </div>

            </div>

          </div>

          <div className="ec-auth-visual-bottom">

            Everyone deserves a little companionship.

          </div>

        </aside>

      </div>

    </main>

  );

};

export default Register;
