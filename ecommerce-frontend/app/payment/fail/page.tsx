import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function PaymentFailPage() {
  return (
    <main style={page}>
      <section style={card}>
        <div style={icon} aria-hidden="true">
          ⚠️
        </div>

        <h1 style={title}>Payment Failed</h1>

        <p style={text}>
          Your payment could not be completed. Please try again or choose a
          different payment method.
        </p>

        <Link href="/checkout" style={tryAgainButton}>
          Try Again
        </Link>
      </section>
    </main>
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
  textAlign: 'center',
  boxSizing: 'border-box',
};

const icon: CSSProperties = {
  fontSize: '55px',
  marginBottom: '15px',
};

const title: CSSProperties = {
  fontSize: '26px',
  marginTop: 0,
  marginBottom: '10px',
};

const text: CSSProperties = {
  color: '#94a3b8',
  fontSize: '14px',
  lineHeight: 1.6,
  marginBottom: '25px',
};

const tryAgainButton: CSSProperties = {
  display: 'block',
  width: '100%',
  padding: '14px',
  borderRadius: '10px',
  background: '#ef4444',
  color: 'white',
  fontWeight: 'bold',
  textDecoration: 'none',
  boxSizing: 'border-box',
};