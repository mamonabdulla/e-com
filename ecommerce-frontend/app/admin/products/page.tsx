'use client';

import type { CSSProperties } from 'react';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/services/api';

type Product = {
  id: number;
  name: string;
  description?: string | null;
  price: number;
  stock: number;
};

export default function AdminProductsPage() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProducts = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get<Product[]>('/product');
      setProducts(response.data);
    } catch (error: unknown) {
      console.error('Failed to fetch products:', error);
      setError('Failed to load products.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  const deleteProduct = async (id: number): Promise<void> => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?',
    );

    if (!confirmed) {
      return;
    }

    try {
      setError('');

      await api.delete(`/product/${id}`);
      await fetchProducts();
    } catch (error: unknown) {
      console.error('Failed to delete product:', error);
      setError('Failed to delete product.');
    }
  };

  if (loading) {
    return (
      <div style={page}>
        <p style={loadingText}>Loading products...</p>
      </div>
    );
  }

  return (
    <div style={page}>
      {/* Header */}
      <div style={header}>
        <h1 style={heading}>📦 Products Management</h1>

        <p style={subheading}>Manage all store products</p>
      </div>

      {error && <div style={errorMessage}>{error}</div>}

      {/* Top action */}
      <button
        type="button"
        onClick={() => router.push('/admin/products/create')}
        style={addButton}
      >
        ➕ Add New Product
      </button>

      {/* Empty state */}
      {products.length === 0 ? (
        <div style={empty}>
          <h3 style={emptyHeading}>No products found</h3>

          <p style={emptyText}>
            Start by adding your first product
          </p>
        </div>
      ) : (
        <div style={grid}>
          {products.map((product) => (
            <article key={product.id} style={card}>
              <h2 style={productName}>{product.name}</h2>

              <p style={description}>
                {product.description || 'No description available'}
              </p>

              <div style={infoRow}>
                <span>💰 ${Number(product.price).toFixed(2)}</span>
                <span>📦 Stock: {product.stock}</span>
              </div>

              <div style={buttonRow}>
                <button
                  type="button"
                  onClick={() =>
                    router.push(
                      `/admin/products/edit/${product.id}`,
                    )
                  }
                  style={editButton}
                >
                  ✏️ Edit
                </button>

                <button
                  type="button"
                  onClick={() => void deleteProduct(product.id)}
                  style={deleteButton}
                >
                  🗑 Delete
                </button>
              </div>
            </article>
          ))}
        </div>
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

const addButton: CSSProperties = {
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

const grid: CSSProperties = {
  display: 'grid',
  gridTemplateColumns:
    'repeat(auto-fit, minmax(260px, 1fr))',
  gap: '20px',
};

const card: CSSProperties = {
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  padding: '20px',
  boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
};

const productName: CSSProperties = {
  marginTop: 0,
  marginBottom: '8px',
};

const description: CSSProperties = {
  color: '#94a3b8',
  fontSize: '13px',
  marginBottom: '12px',
};

const infoRow: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '12px',
  color: '#cbd5e1',
  fontSize: '14px',
  marginBottom: '15px',
  flexWrap: 'wrap',
};

const buttonRow: CSSProperties = {
  display: 'flex',
  gap: '10px',
};

const editButton: CSSProperties = {
  flex: 1,
  padding: '8px',
  borderRadius: '10px',
  border: 'none',
  background: '#6366f1',
  color: 'white',
  cursor: 'pointer',
};

const deleteButton: CSSProperties = {
  flex: 1,
  padding: '8px',
  borderRadius: '10px',
  border: 'none',
  background: '#ef4444',
  color: 'white',
  cursor: 'pointer',
};

const empty: CSSProperties = {
  padding: '40px',
  textAlign: 'center',
  background: '#111827',
  borderRadius: '12px',
  border: '1px solid rgba(255,255,255,0.08)',
};

const emptyHeading: CSSProperties = {
  marginTop: 0,
};

const emptyText: CSSProperties = {
  color: '#94a3b8',
  marginBottom: 0,
};