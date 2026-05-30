'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../services/api';

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/product');
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addToCart = async (productId: number) => {
    try {
      await api.post('/cart', { productId, quantity: 1 });
      alert('Added to cart!');
    } catch (err) {
      alert('Failed to add to cart');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('role');

    router.push('/login');
  };

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', color: 'white' }}>
      
      {/* NAVBAR */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 40px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <h2 style={{ margin: 0 }}>🛍 ShopEasy</h2>

        <button
          onClick={() => router.push('/cart')}
          style={{
            padding: '8px 14px',
            background: '#6366f1',
            border: 'none',
            color: 'white',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          Cart
        </button>
      </div>

      {/* TITLE */}
      <div style={{ padding: '30px 40px 10px' }}>
        <h1 style={{ margin: 0 }}>Products</h1>
        <p style={{ color: '#94a3b8' }}>
          Browse and shop premium items
        </p>
      </div>

      {/* GRID */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          padding: '20px 40px 60px',
        }}
      >
        {products.map((p) => (
          <div key={p.id} style={{
            background: '#111827',
            padding: '15px',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div
              style={{
                height: '120px',
                background: '#1f2937',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px',
                marginBottom: '10px',
              }}
            >
              📦
            </div>

            <h3>{p.name}</h3>
            <p style={{ color: '#94a3b8', fontSize: '14px' }}>
              Premium quality product
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '15px',
                alignItems: 'center',
              }}
            >
              <strong>${p.price}</strong>

              <button
                onClick={() => addToCart(p.id)}
                style={{
                  padding: '8px 14px',
                  background: '#6366f1',
                  border: 'none',
                  color: 'white',
                  borderRadius: '8px',
                  cursor: 'pointer',
                }}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ LOGOUT (BOTTOM LEFT FIXED) */}
      <button
        onClick={handleLogout}
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '20px',
          padding: '10px 16px',
          borderRadius: '8px',
          border: 'none',
          background: '#ef4444',
          color: 'white',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(239,68,68,0.4)',
        }}
      >
        Logout
      </button>
    </div>
  );
}