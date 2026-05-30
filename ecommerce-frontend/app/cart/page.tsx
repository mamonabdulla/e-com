'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../services/api';

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState<any[]>([]);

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

  const removeItem = async (id: number) => {
    try {
      await api.delete(`/cart/${id}`);
      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => {
      return sum + Number(item.product.price) * item.quantity;
    }, 0);
  };

  return (
    <div style={page}>
      
      {/* HEADER */}
      <div style={header}>
        <div>
          <h1 style={{ margin: 0, fontSize: '34px' }}>🛒 My Cart</h1>
          <p style={{ color: '#94a3b8', marginTop: '6px' }}>
            Review your selected products before checkout
          </p>
        </div>

        <button
          onClick={() => router.push('/products')}
          style={btnSecondary}
        >
          ← Continue Shopping
        </button>
      </div>

      {/* EMPTY STATE */}
      {cart.length === 0 ? (
        <div style={emptyBox}>
          <h2>Cart is empty</h2>
          <p style={{ color: '#94a3b8' }}>
            Add products to continue shopping
          </p>
        </div>
      ) : (
        <>
          {/* CART ITEMS */}
          <div style={{ display: 'grid', gap: '16px' }}>
            {cart.map((item) => (
              <div key={item.id} style={card}>
                
                {/* LEFT */}
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={imageBox}>📦</div>

                  <div>
                    <h3 style={{ margin: 0 }}>{item.product.name}</h3>
                    <p style={subText}>Price: ${item.product.price}</p>
                    <p style={subText}>Quantity: {item.quantity}</p>
                  </div>
                </div>

                {/* RIGHT */}
                <div style={{ textAlign: 'right' }}>
                  <h2 style={{ color: '#a5b4fc' }}>
                    ${Number(item.product.price) * item.quantity}
                  </h2>

                  <button
                    onClick={() => removeItem(item.id)}
                    style={btnDanger}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* TOTAL SECTION */}
          <div style={totalBox}>
            <div>
              <p style={{ color: '#94a3b8' }}>Total Amount</p>
              <h1 style={{ margin: 0, fontSize: '40px', color: '#a5b4fc' }}>
                ${getTotal()}
              </h1>
            </div>

            <button
              onClick={() => router.push('/payment')}
              style={btnPrimary}
            >
              Proceed to Payment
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
  color: 'white',
  padding: '40px',
  fontFamily: 'Arial, sans-serif',
};

const header = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '30px',
  flexWrap: 'wrap',
  gap: '15px',
};

const card = {
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  padding: '20px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const imageBox = {
  width: '70px',
  height: '70px',
  background: '#1f2937',
  borderRadius: '10px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: '30px',
};

const emptyBox = {
  textAlign: 'center',
  padding: '50px',
  background: '#111827',
  borderRadius: '16px',
  border: '1px solid rgba(255,255,255,0.08)',
};

const totalBox = {
  marginTop: '30px',
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '16px',
  padding: '25px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const btnPrimary = {
  padding: '14px 20px',
  background: '#6366f1',
  border: 'none',
  color: 'white',
  borderRadius: '10px',
  cursor: 'pointer',
  fontWeight: 'bold',
};

const btnSecondary = {
  padding: '10px 16px',
  background: '#1f2937',
  border: '1px solid rgba(255,255,255,0.1)',
  color: 'white',
  borderRadius: '10px',
  cursor: 'pointer',
};

const btnDanger = {
  padding: '8px 12px',
  background: '#ef4444',
  border: 'none',
  color: 'white',
  borderRadius: '8px',
  cursor: 'pointer',
};

const subText = {
  color: '#94a3b8',
  fontSize: '13px',
  margin: '4px 0',
};