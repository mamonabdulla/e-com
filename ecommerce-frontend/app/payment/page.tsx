'use client';

import type { CSSProperties } from 'react';
import { useState } from 'react';
import api from '../../services/api';

type PaymentResponse = {
  gatewayUrl?: string;
};

export default function PaymentPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePayment = async (): Promise<void> => {
    try {
      setLoading(true);
      setError('');

      const response = await api.post<PaymentResponse>(
        '/payment/initiate',
        {
          orderId: 1,
          amount: 500,
          customer: {
            name: 'Test User',
            email: 'test@gmail.com',
            phone: '01700000000',
          },
        },
      );

      const gatewayUrl = response.data.gatewayUrl;

      if (!gatewayUrl) {
        throw new Error('Payment gateway URL was not returned.');
      }

      window.location.assign(gatewayUrl);
    } catch (error: unknown) {
      console.error('Payment failed:', error);

      setError(
        error instanceof Error
          ? error.message
          : 'Payment failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={page}>
      <section style={card}>
        <h1 style={title}>Payment Checkout</h1>

        <p style={subtitle}>
          Secure SSLCommerz payment gateway
        </p>

        {error && (
          <div role="alert" style={errorMessage}>
            {error}
          </div>
        )}

        <div style={summary}>
          <div style={row}>
            <span>Order ID</span>
            <span>#1</span>
          </div>

          <div style={lastRow}>
            <span>Total Amount</span>

            <span style={amount}>$500</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handlePayment()}
          disabled={loading}
          style={{
            ...paymentButton,
            opacity: loading ? 0.7 : 1,
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? 'Processing Payment...' : 'Pay Now'}
        </button>

        <p style={note}>
          You will be redirected to a secure payment gateway.
        </p>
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
  color: 'white',
  fontFamily: 'Arial, sans-serif',
  padding: '20px',
};

const card: CSSProperties = {
  width: '100%',
  maxWidth: '420px',
  background: '#111827',
  padding: '35px',
  borderRadius: '16px',
  border: '1px solid rgba(255,255,255,0.08)',
  boxSizing: 'border-box',
};

const title: CSSProperties = {
  marginTop: 0,
  marginBottom: '8px',
};

const subtitle: CSSProperties = {
  color: '#94a3b8',
  marginBottom: '25px',
};

const errorMessage: CSSProperties = {
  padding: '12px',
  marginBottom: '18px',
  background: '#7f1d1d',
  color: '#fecaca',
  border: '1px solid #ef4444',
  borderRadius: '10px',
  fontSize: '14px',
};

const summary: CSSProperties = {
  background: '#1f2937',
  padding: '15px',
  borderRadius: '12px',
  marginBottom: '20px',
};

const row: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '15px',
  marginBottom: '10px',
  color: '#cbd5e1',
};

const lastRow: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '15px',
  color: '#cbd5e1',
};

const amount: CSSProperties = {
  color: '#a5b4fc',
  fontWeight: 'bold',
};

const paymentButton: CSSProperties = {
  width: '100%',
  padding: '14px',
  borderRadius: '10px',
  border: 'none',
  background: '#6366f1',
  color: 'white',
  fontWeight: 'bold',
};

const note: CSSProperties = {
  marginTop: '12px',
  marginBottom: 0,
  fontSize: '12px',
  color: '#94a3b8',
  textAlign: 'center',
};