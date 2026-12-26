
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  User,
  Lock,
  Eye,
  EyeOff,
  HeartHandshake,
  CheckCircle,
  ArrowRight,
  AlertCircle,
  LoaderCircle
} from 'lucide-react';

import './Auth.css';

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost:8000/api'
).replace(/\/+$/, '');

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: '',
      submit: ''
    }));
  };

  // Validate the form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Please enter your username.';
    }

    if (!formData.password) {
      newErrors.password = 'Please enter your password.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Connect to Django authentication API
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading || !validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_BASE}/accounts/login/`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            username: formData.username.trim(),
            password: formData.password
          })
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(
            'Too many attempts. Please try again later.'
          );
        }

        if ([400, 401, 403].includes(response.status)) {
          throw new Error(
            'Unable to sign in. Please check your username and password.'
          );
        }

        throw new Error(
          'The server is unavailable. Please try again later.'
        );
      }

      // Validate authentication response
      if (
        typeof data?.tokens?.access !== 'string' ||
        typeof data?.tokens?.refresh !== 'string' ||
        !data.tokens.access ||
        !data.tokens.refresh
      ) {
        throw new Error(
          'Invalid login response. Please try again.'
        );
      }

      // Preserve the existing JWT authentication system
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

      // Redirect to the existing role-based dashboard
      navigate('/dashboard', { replace: true });

    } catch (error) {
      setErrors({
        submit:
          error instanceof TypeError
            ? 'Cannot connect to the server. Please try again.'
            : error.message || 'Unable to sign in.'
      });

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="ec-auth-page">

      <div className="ec-auth-layout">

        {/* LOGIN FORM */}

        <section
          className="ec-auth-form-panel"
          aria-labelledby="login-heading"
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

          <div className="ec-auth-heading">

            <span className="ec-auth-eyebrow">
              YOUR ELDERCARE ACCOUNT
            </span>

            <h1 id="login-heading">
              Welcome back.
            </h1>

            <p>
              Sign in to continue to your ElderCare account.
            </p>

          </div>

          <form
            className="ec-auth-form"
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isLoading}
          >

            {/* USERNAME */}

            <div className="ec-auth-field">

              <label htmlFor="username">
                Username
              </label>

              <div
                className={`ec-auth-input ${
                  errors.username ? 'ec-input-error' : ''
                }`}
              >

                <User size={20} aria-hidden="true" />

                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  aria-invalid={!!errors.username}
                  aria-describedby={
                    errors.username
                      ? 'username-error'
                      : undefined
                  }
                />

              </div>

              {errors.username && (
                <span
                  id="username-error"
                  className="ec-auth-error"
                  role="alert"
                >
                  {errors.username}
                </span>
              )}

            </div>

            {/* PASSWORD */}

            <div className="ec-auth-field">

              <label htmlFor="password">
                Password
              </label>

              <div
                className={`ec-auth-input ${
                  errors.password ? 'ec-input-error' : ''
                }`}
              >

                <Lock size={20} aria-hidden="true" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  aria-invalid={!!errors.password}
                  aria-describedby={
                    errors.password
                      ? 'password-error'
                      : undefined
                  }
                />

                <button
                  type="button"
                  className="ec-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                >
                  {showPassword
                    ? <EyeOff size={20} />
                    : <Eye size={20} />
                  }
                </button>

              </div>

              {errors.password && (
                <span
                  id="password-error"
                  className="ec-auth-error"
                  role="alert"
                >
                  {errors.password}
                </span>
              )}

            </div>

            {/* SERVER ERROR */}

            {errors.submit && (
              <div
                className="ec-auth-alert"
                role="alert"
              >
                <AlertCircle size={20} aria-hidden="true" />
                <span>{errors.submit}</span>
              </div>
            )}

            {/* SIGN IN BUTTON */}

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

                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight size={20} aria-hidden="true" />
                </>
              )}
            </button>

          </form>

          {/* REGISTRATION LINK */}

          <div className="ec-auth-switch">

            <p>New to ElderCare?</p>

            <Link to="/register">
              Create an account
            </Link>

          </div>

          <Link to="/" className="ec-auth-back">
            ← Back to homepage
          </Link>

        </section>

        {/* RIGHT SIDE INFORMATION PANEL */}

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
              Care begins with connection.
            </h2>

            <p>
              Because everyone deserves companionship,
              dignity and meaningful moments.
            </p>

            <div className="ec-auth-features">

              <div>
                <CheckCircle size={22} aria-hidden="true" />
                <span>Meaningful companionship</span>
              </div>

              <div>
                <CheckCircle size={22} aria-hidden="true" />
                <span>Everyday support</span>
              </div>

              <div>
                <CheckCircle size={22} aria-hidden="true" />
                <span>Designed for everyone</span>
              </div>

            </div>

          </div>

          <div className="ec-auth-visual-bottom">
            A little companionship makes a big difference.
          </div>

        </aside>

      </div>

    </main>
  );
};

export default Login;
