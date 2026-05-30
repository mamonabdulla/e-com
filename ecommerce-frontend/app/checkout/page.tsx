'use client';

import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function CheckoutPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      setCart(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const total = cart.reduce((sum, item) => {
    return sum + Number(item.product.price) * item.quantity;
  }, 0);

  const handlePayment = async () => {
    try {
      setLoading(true);

      const payload = {
        orderId: `ORDER-${Date.now()}`,
        amount: total,
        customer: {
          name: 'Test User',
          email: 'test@example.com',
          address: 'Bangladesh',
        },
      };

      const res = await api.post('/payment/initiate', payload);

      if (res.data?.gatewayUrl) {
        window.location.href = res.data.gatewayUrl;
      } else {
        alert('Payment URL not found');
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
      
      {/* HEADER */}
      <div style={header}>
        <h1 style={{ margin: 0, fontSize: '34px' }}>
          🧾 Checkout
        </h1>

        <p style={{ color: '#94a3b8', marginTop: '6px' }}>
          Review your order before payment
        </p>
      </div>

      {/* EMPTY */}
      {cart.length === 0 ? (
        <div style={emptyBox}>
          <h2>Your cart is empty</h2>
          <p style={{ color: '#94a3b8' }}>
            Add products to continue checkout
          </p>
        </div>
      ) : (
        <>
          {/* ITEMS */}
          <div style={{ display: 'grid', gap: '12px' }}>
            {cart.map((item) => (
              <div key={item.id} style={itemCard}>
                <div>
                  <h3 style={{ margin: 0 }}>
                    {item.product.name}
                  </h3>

                  <p style={text}>
                    ${item.product.price} × {item.quantity}
                  </p>
                </div>

                <h3 style={{ color: '#a5b4fc' }}>
                  ${Number(item.product.price) * item.quantity}
                </h3>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div style={summaryBox}>
            <div>
              <p style={{ color: '#94a3b8', margin: 0 }}>
                Total Amount
              </p>

              <h1 style={{ margin: 0, fontSize: '40px', color: '#a5b4fc' }}>
                ${total}
              </h1>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              style={{
                ...btnPrimary,
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? 'Processing...' : 'Pay Now'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: '100vh',
  background: '#0f172a',
  padding: '40px',
  color: 'white',
  fontFamily: 'Arial, sans-serif',
};

const header = {
  marginBottom: '25px',
};

const emptyBox = {
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  padding: '40px',
  textAlign: 'center',
};

const itemCard = {
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '12px',
  padding: '18px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const summaryBox = {
  marginTop: '25px',
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  padding: '25px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '20px',
};

const text = {
  color: '#94a3b8',
  margin: '5px 0 0',
};

const btnPrimary = {
  padding: '14px 22px',
  borderRadius: '10px',
  border: 'none',
  background: '#6366f1',
  color: 'white',
  fontWeight: 'bold',
  fontSize: '15px',
};