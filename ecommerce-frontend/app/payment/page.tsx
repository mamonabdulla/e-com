'use client';

import { useState } from 'react';
import api from '../../services/api';

export default function PaymentPage() {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    try {
      setLoading(true);

      const res = await api.post('/payment/initiate', {
        orderId: 1,
        amount: 500,
        customer: {
          name: 'Test User',
          email: 'test@gmail.com',
          phone: '01700000000',
        },
      });

      const gatewayUrl = res.data.gatewayUrl;

      if (gatewayUrl) {
        window.location.href = gatewayUrl;
      } else {
        alert('Payment gateway not found');
      }
    } catch (err) {
      console.log(err);
      alert('Payment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={page}>
      
      <div style={card}>
        
        {/* HEADER */}
        <h1 style={{ marginBottom: '8px' }}>
          Payment Checkout
        </h1>

        <p style={{ color: '#94a3b8', marginBottom: '25px' }}>
          Secure SSLCommerz payment gateway
        </p>

        {/* ORDER SUMMARY */}
        <div style={summary}>
          <div style={row}>
            <span>Order ID</span>
            <span>#1</span>
          </div>

          <div style={row}>
            <span>Total Amount</span>
            <span style={{ color: '#a5b4fc', fontWeight: 'bold' }}>
              $500
            </span>
          </div>
        </div>

        {/* BUTTON */}
        <button
          onClick={handlePayment}
          disabled={loading}
          style={{
            ...btn,
            opacity: loading ? 0.7 : 1,
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? 'Processing Payment...' : 'Pay Now'}
        </button>

        <p style={note}>
          You will be redirected to a secure payment gateway
        </p>
      </div>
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
  color: 'white',
  fontFamily: 'Arial, sans-serif',
  padding: '20px',
};

const card = {
  width: '100%',
  maxWidth: '420px',
  background: '#111827',
  padding: '35px',
  borderRadius: '16px',
  border: '1px solid rgba(255,255,255,0.08)',
};

const summary = {
  background: '#1f2937',
  padding: '15px',
  borderRadius: '12px',
  marginBottom: '20px',
};

const row = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '10px',
  color: '#cbd5e1',
};

const btn = {
  width: '100%',
  padding: '14px',
  borderRadius: '10px',
  border: 'none',
  background: '#6366f1',
  color: 'white',
  fontWeight: 'bold',
};

const note = {
  marginTop: '12px',
  fontSize: '12px',
  color: '#94a3b8',
  textAlign: 'center',
};