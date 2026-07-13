'use client';

import type { CSSProperties } from 'react';
import { useCallback, useEffect, useState } from 'react';
import api from '../../services/api';

type Product = {
  id: number;
  name: string;
  price: number | string;
};

type CartItem = {
  id: number;
  quantity: number;
  product: Product;
};

type PaymentResponse = {
  gatewayUrl?: string;
};

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loadingCart, setLoadingCart] = useState(true);
  const [processingPayment, setProcessingPayment] =
    useState(false);
  const [error, setError] = useState('');

  const fetchCart = useCallback(async (): Promise<void> => {
    try {
      setLoadingCart(true);
      setError('');

      const response = await api.get<CartItem[]>('/cart');
      setCart(response.data);
    } catch (error: unknown) {
      console.error('Failed to load cart:', error);
      setError('Failed to load your cart.');
    } finally {
      setLoadingCart(false);
    }
  }, []);

  useEffect(() => {
    void fetchCart();
  }, [fetchCart]);

  const getItemTotal = (item: CartItem): number => {
    return Number(item.product.price) * item.quantity;
  };

  const total = cart.reduce(
    (sum, item) => sum + getItemTotal(item),
    0,
  );

  const handlePayment = async (): Promise<void> => {
    if (cart.length === 0 || total <= 0) {
      setError('Your cart is empty.');
      return;
    }

    try {
      setProcessingPayment(true);
      setError('');

      const payload = {
        orderId: `ORDER-${Date.now()}`,
        amount: Number(total.toFixed(2)),
        customer: {
          name: 'Test User',
          email: 'test@example.com',
          address: 'Bangladesh',
        },
      };

      const response = await api.post<PaymentResponse>(
        '/payment/initiate',
        payload,
      );

      const gatewayUrl = response.data.gatewayUrl;

      if (!gatewayUrl) {
        throw new Error('Payment gateway URL was not returned.');
      }

      window.location.assign(gatewayUrl);
    } catch (error: unknown) {
      console.error('Payment initiation failed:', error);

      setError(
        error instanceof Error
          ? error.message
          : 'Payment initiation failed.',
      );
    } finally {
      setProcessingPayment(false);
    }
  };

  if (loadingCart) {
    return (
      <div style={page}>
        <p style={loadingText}>Loading checkout...</p>
      </div>
    );
  }

  return (
    <div style={page}>
      {/* Header */}
      <div style={header}>
        <h1 style={heading}>🧾 Checkout</h1>

        <p style={subheading}>
          Review your order before payment
        </p>
      </div>

      {error && <div style={errorMessage}>{error}</div>}

      {/* Empty state */}
      {cart.length === 0 ? (
        <div style={emptyBox}>
          <h2 style={emptyHeading}>Your cart is empty</h2>

          <p style={emptyText}>
            Add products to continue checkout
          </p>
        </div>
      ) : (
        <>
          {/* Items */}
          <div style={itemList}>
            {cart.map((item) => (
              <article key={item.id} style={itemCard}>
                <div>
                  <h3 style={productName}>
                    {item.product.name}
                  </h3>

                  <p style={text}>
                    ${Number(item.product.price).toFixed(2)} ×{' '}
                    {item.quantity}
                  </p>
                </div>

                <h3 style={itemTotal}>
                  ${getItemTotal(item).toFixed(2)}
                </h3>
              </article>
            ))}
          </div>

          {/* Summary */}
          <div style={summaryBox}>
            <div>
              <p style={totalLabel}>Total Amount</p>

              <h1 style={totalAmount}>
                ${total.toFixed(2)}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => void handlePayment()}
              disabled={processingPayment}
              style={{
                ...primaryButton,
                opacity: processingPayment ? 0.7 : 1,
                cursor: processingPayment
                  ? 'not-allowed'
                  : 'pointer',
              }}
            >
              {processingPayment ? 'Processing...' : 'Pay Now'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const page: CSSProperties = {
  minHeight: '100vh',
  background: '#0f172a',
  padding: '40px',
  color: 'white',
  fontFamily: 'Arial, sans-serif',
};

const header: CSSProperties = {
  marginBottom: '25px',
};

const heading: CSSProperties = {
  margin: 0,
  fontSize: '34px',
};

const subheading: CSSProperties = {
  color: '#94a3b8',
  marginTop: '6px',
};

const loadingText: CSSProperties = {
  color: '#cbd5e1',
};

const errorMessage: CSSProperties = {
  padding: '12px 16px',
  marginBottom: '20px',
  background: '#7f1d1d',
  color: '#fecaca',
  border: '1px solid #ef4444',
  borderRadius: '10px',
};

const emptyBox: CSSProperties = {
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  padding: '40px',
  textAlign: 'center',
};

const emptyHeading: CSSProperties = {
  marginTop: 0,
};

const emptyText: CSSProperties = {
  color: '#94a3b8',
  marginBottom: 0,
};

const itemList: CSSProperties = {
  display: 'grid',
  gap: '12px',
};

const itemCard: CSSProperties = {
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '12px',
  padding: '18px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '20px',
  flexWrap: 'wrap',
};

const productName: CSSProperties = {
  margin: 0,
};

const text: CSSProperties = {
  color: '#94a3b8',
  margin: '5px 0 0',
};

const itemTotal: CSSProperties = {
  color: '#a5b4fc',
  margin: 0,
};

const summaryBox: CSSProperties = {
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

const totalLabel: CSSProperties = {
  color: '#94a3b8',
  margin: 0,
};

const totalAmount: CSSProperties = {
  margin: 0,
  fontSize: '40px',
  color: '#a5b4fc',
};

const primaryButton: CSSProperties = {
  padding: '14px 22px',
  borderRadius: '10px',
  border: 'none',
  background: '#6366f1',
  color: 'white',
  fontWeight: 'bold',
  fontSize: '15px',
};