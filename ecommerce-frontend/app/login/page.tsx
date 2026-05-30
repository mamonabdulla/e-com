'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../services/api';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async (e: any) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post('/auth/login', {
        email,
        password,
      });

      localStorage.setItem('token', res.data.access_token);
      localStorage.setItem('refresh_token', res.data.refresh_token);
      localStorage.setItem('role', res.data.role);

      alert('Login successful');

      if (res.data.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/products');
      }
    } catch (error: any) {
      console.log(error);
      alert(error?.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={page}>
      
      <div style={card}>
        
        {/* HEADER */}
        <h1 style={title}>Welcome Back</h1>

        <p style={subtitle}>
          Login to continue shopping
        </p>

        {/* FORM */}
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

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            style={{
              ...btn,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* REGISTER LINK */}
        <p style={footer}>
          Don&apos;t have an account?{' '}
          <span
            onClick={() => router.push('/register')}
            style={link}
          >
            Register
          </span>
        </p>

      </div>
    </div>
  );
}

/* ================= INPUT COMPONENT ================= */

function Input({ label, value, setValue, type, placeholder }: any) {
  return (
    <div style={{ marginBottom: '16px' }}>
      <label style={labelStyle}>{label}</label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        style={input}
      />
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: '#0f172a',
  fontFamily: 'Arial, sans-serif',
  color: 'white',
  padding: '20px',
};

const card = {
  width: '100%',
  maxWidth: '420px',
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '16px',
  padding: '35px',
};

const title = {
  fontSize: '28px',
  marginBottom: '6px',
  textAlign: 'center',
};

const subtitle = {
  textAlign: 'center',
  color: '#94a3b8',
  marginBottom: '25px',
  fontSize: '14px',
};

const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontSize: '13px',
  color: '#cbd5e1',
};

const input = {
  width: '100%',
  padding: '12px',
  borderRadius: '10px',
  border: '1px solid rgba(255,255,255,0.08)',
  background: '#1f2937',
  color: 'white',
  outline: 'none',
};

const btn = {
  width: '100%',
  padding: '13px',
  borderRadius: '10px',
  border: 'none',
  background: '#6366f1',
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginTop: '10px',
};

const footer = {
  textAlign: 'center',
  marginTop: '18px',
  fontSize: '14px',
  color: '#94a3b8',
};

const link = {
  color: '#818cf8',
  cursor: 'pointer',
  fontWeight: 'bold',
};