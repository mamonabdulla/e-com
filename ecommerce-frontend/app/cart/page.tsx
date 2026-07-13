'use client';

import type { CSSProperties } from 'react';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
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

export default function CartPage() {
  const router = useRouter();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [removingItemId, setRemovingItemId] =
    useState<number | null>(null);

  const fetchCart = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get<CartItem[]>('/cart');
      setCart(response.data);
    } catch (error: unknown) {
      console.error('Failed to load cart:', error);
      setError('Failed to load your cart.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchCart();
  }, [fetchCart]);

  const removeItem = async (id: number): Promise<void> => {
    try {
      setRemovingItemId(id);
      setError('');

      await api.delete(`/cart/${id}`);
      await fetchCart();
    } catch (error: unknown) {
      console.error('Failed to remove cart item:', error);
      setError('Failed to remove the item from your cart.');
    } finally {
      setRemovingItemId(null);
    }
  };

  const getItemTotal = (item: CartItem): number => {
    return Number(item.product.price) * item.quantity;
  };

  const getTotal = (): number => {
    return cart.reduce(
      (sum, item) => sum + getItemTotal(item),
      0,
    );
  };

  if (loading) {
    return (
      <div style={page}>
        <p style={loadingText}>Loading your cart...</p>
      </div>
    );
  }

  return (
    <div style={page}>
      {/* Header */}
      <div style={header}>
        <div>
          <h1 style={heading}>🛒 My Cart</h1>

          <p style={subheading}>
            Review your selected products before checkout
          </p>
        </div>

        <button
          type="button"
          onClick={() => router.push('/products')}
          style={secondaryButton}
        >
          ← Continue Shopping
        </button>
      </div>

      {error && <div style={errorMessage}>{error}</div>}

      {/* Empty state */}
      {cart.length === 0 ? (
        <div style={emptyBox}>
          <h2 style={emptyHeading}>Cart is empty</h2>

          <p style={emptyText}>
            Add products to continue shopping
          </p>
        </div>
      ) : (
        <>
          {/* Cart items */}
          <div style={cartList}>
            {cart.map((item) => {
              const isRemoving = removingItemId === item.id;

              return (
                <article key={item.id} style={card}>
                  <div style={productSection}>
                    <div style={imageBox}>📦</div>

                    <div>
                      <h3 style={productName}>
                        {item.product.name}
                      </h3>

                      <p style={subText}>
                        Price: $
                        {Number(item.product.price).toFixed(2)}
                      </p>

                      <p style={subText}>
                        Quantity: {item.quantity}
                      </p>
                    </div>
                  </div>

                  <div style={itemActions}>
                    <h2 style={itemPrice}>
                      ${getItemTotal(item).toFixed(2)}
                    </h2>

                    <button
                      type="button"
                      onClick={() => void removeItem(item.id)}
                      style={{
                        ...dangerButton,
                        opacity: isRemoving ? 0.6 : 1,
                      }}
                      disabled={isRemoving}
                    >
                      {isRemoving ? 'Removing...' : 'Remove'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Total section */}
          <div style={totalBox}>
            <div>
              <p style={totalLabel}>Total Amount</p>

              <h1 style={totalAmount}>
                ${getTotal().toFixed(2)}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => router.push('/payment')}
              style={primaryButton}
            >
              Proceed to Payment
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
  color: 'white',
  padding: '40px',
  fontFamily: 'Arial, sans-serif',
};

const header: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '30px',
  flexWrap: 'wrap',
  gap: '15px',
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

const cartList: CSSProperties = {
  display: 'grid',
  gap: '16px',
};

const card: CSSProperties = {
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  padding: '20px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '20px',
};

const productSection: CSSProperties = {
  display: 'flex',
  gap: '16px',
  alignItems: 'center',
};

const imageBox: CSSProperties = {
  width: '70px',
  height: '70px',
  background: '#1f2937',
  borderRadius: '10px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: '30px',
  flexShrink: 0,
};

const productName: CSSProperties = {
  margin: 0,
};

const subText: CSSProperties = {
  color: '#94a3b8',
  fontSize: '13px',
  margin: '4px 0',
};

const itemActions: CSSProperties = {
  textAlign: 'right',
};

const itemPrice: CSSProperties = {
  color: '#a5b4fc',
  marginTop: 0,
};

const emptyBox: CSSProperties = {
  textAlign: 'center',
  padding: '50px',
  background: '#111827',
  borderRadius: '16px',
  border: '1px solid rgba(255,255,255,0.08)',
};

const emptyHeading: CSSProperties = {
  marginTop: 0,
};

const emptyText: CSSProperties = {
  color: '#94a3b8',
  marginBottom: 0,
};

const totalBox: CSSProperties = {
  marginTop: '30px',
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '16px',
  padding: '25px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '20px',
};

const totalLabel: CSSProperties = {
  color: '#94a3b8',
};

const totalAmount: CSSProperties = {
  margin: 0,
  fontSize: '40px',
  color: '#a5b4fc',
};

const primaryButton: CSSProperties = {
  padding: '14px 20px',
  background: '#6366f1',
  border: 'none',
  color: 'white',
  borderRadius: '10px',
  cursor: 'pointer',
  fontWeight: 'bold',
};

const secondaryButton: CSSProperties = {
  padding: '10px 16px',
  background: '#1f2937',
  border: '1px solid rgba(255,255,255,0.1)',
  color: 'white',
  borderRadius: '10px',
  cursor: 'pointer',
};

const dangerButton: CSSProperties = {
  padding: '8px 12px',
  background: '#ef4444',
  border: 'none',
  color: 'white',
  borderRadius: '8px',
  cursor: 'pointer',
};