'use client';

import { useState } from 'react';
import api from '@/services/api';
import { useRouter } from 'next/navigation';

export default function CreateProductPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);

  const createProduct = async (e: any) => {
    e.preventDefault();

    try {
      setLoading(true);

      await api.post('/product', {
        name,
        description,
        price: Number(price),
        stock: Number(stock),
        image,
      });

      alert('Product created successfully');
      router.push('/admin/products');
    } catch (error: any) {
      console.log(error);
      alert(error?.response?.data?.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={page}>
      <div style={card}>
        
        <h1 style={title}>➕ Create Product</h1>
        <p style={subtitle}>Add a new product to your store</p>

        <form onSubmit={createProduct}>

          <Input label="Product Name" value={name} setValue={setName} placeholder="iPhone 15 Pro" />

          <Input label="Description" value={description} setValue={setDescription} placeholder="Write product details..." textarea />

          <Input label="Price" value={price} setValue={setPrice} placeholder="999" />

          <Input label="Stock" value={stock} setValue={setStock} placeholder="50" />

          <Input label="Image URL" value={image} setValue={setImage} placeholder="https://..." />

          <button type="submit" disabled={loading} style={button}>
            {loading ? 'Creating...' : 'Create Product'}
          </button>

          <button
            type="button"
            onClick={() => router.push('/admin/products')}
            style={secondaryButton}
          >
            Cancel
          </button>

        </form>
      </div>
    </div>
  );
}

/* ================= INPUT COMPONENT ================= */

function Input({ label, value, setValue, placeholder, textarea }: any) {
  return (
    <div style={{ marginBottom: '16px' }}>
      <label style={labelStyle}>{label}</label>

      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          style={inputStyle}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          style={inputStyle}
        />
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: '100vh',
  background: '#0f172a',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '40px',
  fontFamily: 'Arial, sans-serif',
};

const card = {
  width: '100%',
  maxWidth: '520px',
  background: '#111827',
  padding: '30px',
  borderRadius: '16px',
  border: '1px solid rgba(255,255,255,0.08)',
  boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
  color: 'white',
};

const title = {
  fontSize: '26px',
  marginBottom: '5px',
};

const subtitle = {
  color: '#94a3b8',
  marginBottom: '20px',
  fontSize: '14px',
};

const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontSize: '13px',
  color: '#cbd5e1',
};

const inputStyle = {
  width: '100%',
  padding: '12px',
  borderRadius: '10px',
  border: '1px solid rgba(255,255,255,0.1)',
  background: '#0f172a',
  color: 'white',
  outline: 'none',
};

const button = {
  width: '100%',
  padding: '12px',
  borderRadius: '10px',
  border: 'none',
  background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginTop: '10px',
};

const secondaryButton = {
  width: '100%',
  padding: '12px',
  borderRadius: '10px',
  border: '1px solid rgba(255,255,255,0.1)',
  background: 'transparent',
  color: '#cbd5e1',
  cursor: 'pointer',
  marginTop: '10px',
};