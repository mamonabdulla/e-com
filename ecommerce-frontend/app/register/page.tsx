'use client';

import type {
  ChangeEvent,
  CSSProperties,
  FormEvent,
} from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../services/api';

type ApiErrorResponse = {
  message?: string | string[];
};

type InputProps = {
  id: string;
  label: string;
  value: string;
  setValue: (value: string) => void;
  type: 'text' | 'email' | 'password';
  placeholder: string;
  autoComplete: string;
};

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    try {
      setLoading(true);
      setError('');

      await api.post('/auth/register', {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      router.push('/login');
    } catch (error: unknown) {
      console.error('Registration failed:', error);

      let message = 'Registration failed';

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
        <h1 style={title}>Create Account</h1>

        <p style={subtitle}>
          Join us to start shopping
        </p>

        {error && (
          <div role="alert" style={errorMessage}>
            {error}
          </div>
        )}

        <form onSubmit={handleRegister}>
          <Input
            id="register-name"
            label="Full Name"
            value={name}
            setValue={setName}
            type="text"
            placeholder="Enter your name"
            autoComplete="name"
          />

          <Input
            id="register-email"
            label="Email Address"
            value={email}
            setValue={setEmail}
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
          />

          <Input
            id="register-password"
            label="Password"
            value={password}
            setValue={setPassword}
            type="password"
            placeholder="Enter your password"
            autoComplete="new-password"
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              ...registerButton,
              opacity: loading ? 0.7 : 1,
              cursor: loading
                ? 'not-allowed'
                : 'pointer',
            }}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p style={footerText}>
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => router.push('/login')}
            style={loginLink}
          >
            Login
          </button>
        </p>
      </section>
    </main>
  );
}

function Input({
  id,
  label,
  value,
  setValue,
  type,
  placeholder,
  autoComplete,
}: InputProps) {
  const handleChange = (
    event: ChangeEvent<HTMLInputElement>,
  ): void => {
    setValue(event.target.value);
  };

  return (
    <div style={inputGroup}>
      <label htmlFor={id} style={labelStyle}>
        {label}
      </label>

      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        style={inputStyle}
        autoComplete={autoComplete}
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

const registerButton: CSSProperties = {
  width: '100%',
  padding: '13px',
  borderRadius: '10px',
  border: 'none',
  background: '#6366f1',
  color: 'white',
  fontWeight: 'bold',
  marginTop: '10px',
};

const footerText: CSSProperties = {
  textAlign: 'center',
  marginTop: '18px',
  marginBottom: 0,
  fontSize: '14px',
  color: '#94a3b8',
};

const loginLink: CSSProperties = {
  padding: 0,
  border: 'none',
  background: 'transparent',
  color: '#818cf8',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: 'inherit',
};