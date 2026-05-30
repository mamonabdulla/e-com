'use client';

import { useEffect, useState } from 'react';
import api from '@/services/api';
import { useRouter } from 'next/navigation';

export default function AdminProductsPage() {
  const router = useRouter();

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/product');
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id: number) => {
    try {
      await api.delete(`/product/${id}`);
      fetchProducts();
    } catch (err) {
      console.log(err);
      alert('Failed to delete product');
    }
  };

  if (loading) {
    return (
      <div style={page}>
        <p style={{ color: '#cbd5e1' }}>Loading products...</p>
      </div>
    );
  }

  return (
    <div style={page}>
      
      {/* HEADER */}
      <div style={header}>
        <h1 style={{ margin: 0, fontSize: '34px' }}>
          📦 Products Management
        </h1>

        <p style={{ color: '#94a3b8', marginTop: '6px' }}>
          Manage all store products
        </p>
      </div>

      {/* TOP ACTION */}
      <button
        onClick={() => router.push('/admin/products/create')}
        style={addButton}
      >
        ➕ Add New Product
      </button>

      {/* EMPTY STATE */}
      {products.length === 0 ? (
        <div style={empty}>
          <h3>No products found</h3>
          <p style={{ color: '#94a3b8' }}>
            Start by adding your first product
          </p>
        </div>
      ) : (
        <div style={grid}>
          {products.map((product) => (
            <div key={product.id} style={card}>

              <h2 style={{ marginBottom: '8px' }}>
                {product.name}
              </h2>

              <p style={desc}>
                {product.description}
              </p>

              <div style={infoRow}>
                <span>💰 ${product.price}</span>
                <span>📦 Stock: {product.stock}</span>
              </div>

              <div style={btnRow}>
                <button
                  onClick={() =>
                    router.push(`/admin/products/edit/${product.id}`)
                  }
                  style={editBtn}
                >
                  ✏️ Edit
                </button>

                <button
                  onClick={() => deleteProduct(product.id)}
                  style={deleteBtn}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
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
  marginBottom: '25px',
};

const addButton = {
  padding: '12px 18px',
  borderRadius: '12px',
  border: 'none',
  background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginBottom: '25px',
  boxShadow: '0 4px 15px rgba(99,102,241,0.4)',
};

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
  gap: '20px',
};

const card = {
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  padding: '20px',
  boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
};

const desc = {
  color: '#94a3b8',
  fontSize: '13px',
  marginBottom: '12px',
};

const infoRow = {
  display: 'flex',
  justifyContent: 'space-between',
  color: '#cbd5e1',
  fontSize: '14px',
  marginBottom: '15px',
};

const btnRow = {
  display: 'flex',
  gap: '10px',
};

const editBtn = {
  flex: 1,
  padding: '8px',
  borderRadius: '10px',
  border: 'none',
  background: '#6366f1',
  color: 'white',
  cursor: 'pointer',
};

const deleteBtn = {
  flex: 1,
  padding: '8px',
  borderRadius: '10px',
  border: 'none',
  background: '#ef4444',
  color: 'white',
  cursor: 'pointer',
};

const empty = {
  padding: '40px',
  textAlign: 'center',
  background: '#111827',
  borderRadius: '12px',
  border: '1px solid rgba(255,255,255,0.08)',
};