'use client';

import type {
  ChangeEvent,
  CSSProperties,
  FormEvent,
} from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../services/api';

type LoginResponse = {
  access_token: string;
  refresh_token?: string;
  role: string;
};

type ApiErrorResponse = {
  message?: string | string[];
};

type InputProps = {
  label: string;
  value: string;
  setValue: (value: string) => void;
  type: 'email' | 'password' | 'text';
  placeholder: string;
};

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const login = async (
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    try {
      setLoading(true);
      setError('');

      const response = await api.post<LoginResponse>(
        '/auth/login',
        {
          email: email.trim(),
          password,
        },
      );

      localStorage.setItem(
        'token',
        response.data.access_token,
      );

      if (response.data.refresh_token) {
        localStorage.setItem(
          'refresh_token',
          response.data.refresh_token,
        );
      } else {
        localStorage.removeItem('refresh_token');
      }

      localStorage.setItem('role', response.data.role);

      if (response.data.role?.toLowerCase() === 'admin') {
        router.push('/admin');
      } else {
        router.push('/products');
      }
    } catch (error: unknown) {
      console.error('Login failed:', error);

      let message = 'Login failed';

      if (
        typeof error === 'object' &&
        error !== null &&
        'response' in error
      ) {
        const responseError = error as {
          response?: {
            data?: ApiErrorResponse;
          };
        };

        const apiMessage =
          responseError.response?.data?.message;

        if (Array.isArray(apiMessage)) {
          message = apiMessage.join(', ');
        } else if (typeof apiMessage === 'string') {
          message = apiMessage;
        }
      }

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={page}>
      <section style={card}>
        <h1 style={title}>Welcome Back</h1>

        <p style={subtitle}>
          Login to continue shopping
        </p>

        {error && (
          <div role="alert" style={errorMessage}>
            {error}
          </div>
        )}

        <form onSubmit={login}>
          <Input
            label="Email Address"
            value={email}
            setValue={setEmail}
            type="email"
            placeholder="Enter your email"
          />

          <Input
            label="Password"
            value={password}
            setValue={setPassword}
            type="password"
            placeholder="Enter your password"
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              ...loginButton,
              opacity: loading ? 0.7 : 1,
              cursor: loading
                ? 'not-allowed'
                : 'pointer',
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p style={footer}>
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={() => router.push('/register')}
            style={registerLink}
          >
            Register
          </button>
        </p>
      </section>
    </main>
  );
}

function Input({
  label,
  value,
  setValue,
  type,
  placeholder,
}: InputProps) {
  const inputId = `login-${type}`;

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>,
  ): void => {
    setValue(event.target.value);
  };

  return (
    <div style={inputGroup}>
      <label htmlFor={inputId} style={labelStyle}>
        {label}
      </label>

      <input
        id={inputId}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        style={inputStyle}
        autoComplete={
          type === 'password'
            ? 'current-password'
            : 'email'
        }
        required
      />
    </div>
  );
}

const page: CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: '#0f172a',
  fontFamily: 'Arial, sans-serif',
  color: 'white',
  padding: '20px',
};

const card: CSSProperties = {
  width: '100%',
  maxWidth: '420px',
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '16px',
  padding: '35px',
  boxSizing: 'border-box',
};

const title: CSSProperties = {
  fontSize: '28px',
  marginTop: 0,
  marginBottom: '6px',
  textAlign: 'center',
};

const subtitle: CSSProperties = {
  textAlign: 'center',
  color: '#94a3b8',
  marginBottom: '25px',
  fontSize: '14px',
};

const errorMessage: CSSProperties = {
  padding: '12px',
  marginBottom: '18px',
  borderRadius: '10px',
  background: '#7f1d1d',
  border: '1px solid #ef4444',
  color: '#fecaca',
  fontSize: '14px',
  textAlign: 'center',
};

const inputGroup: CSSProperties = {
  marginBottom: '16px',
};

const labelStyle: CSSProperties = {
  display: 'block',
  marginBottom: '6px',
  fontSize: '13px',
  color: '#cbd5e1',
};

const inputStyle: CSSProperties = {
  width: '100%',
  padding: '12px',
  borderRadius: '10px',
  border: '1px solid rgba(255,255,255,0.08)',
  background: '#1f2937',
  color: 'white',
  outline: 'none',
  boxSizing: 'border-box',
};

const loginButton: CSSProperties = {
  width: '100%',
  padding: '13px',
  borderRadius: '10px',
  border: 'none',
  background: '#6366f1',
  color: 'white',
  fontWeight: 'bold',
  marginTop: '10px',
};

const footer: CSSProperties = {
  textAlign: 'center',
  marginTop: '18px',
  marginBottom: 0,
  fontSize: '14px',
  color: '#94a3b8',
};

const registerLink: CSSProperties = {
  padding: 0,
  border: 'none',
  background: 'transparent',
  color: '#818cf8',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: 'inherit',
};