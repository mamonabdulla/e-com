'use client';

import { useEffect, useState } from 'react';
import api from '@/services/api';
import { useRouter, useParams } from 'next/navigation';

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // GET PRODUCT BY ID
  const fetchProduct = async () => {
    try {
      const res = await api.get(`/product/${id}`);

      setName(res.data.name);
      setDescription(res.data.description);
      setPrice(res.data.price);
      setStock(res.data.stock);
      setImage(res.data.image || '');
    } catch (err) {
      console.log(err);
      alert('Failed to load product');
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (id) fetchProduct();
  }, [id]);

  // UPDATE PRODUCT
  const updateProduct = async (e: any) => {
    e.preventDefault();

    try {
      setLoading(true);

      await api.patch(`/product/${id}`, {
        name,
        description,
        price: Number(price),
        stock: Number(stock),
        image,
      });

      alert('Product updated successfully');

      router.push('/admin/products');
    } catch (err) {
      console.log(err);
      alert('Failed to update product');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <p style={{ padding: '20px' }}>Loading product...</p>;
  }

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto' }}>
      <h1>✏️ Edit Product</h1>

      <form onSubmit={updateProduct}>
        <input
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />

        <input
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />

        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '10px',
            cursor: 'pointer',
          }}
        >
          {loading ? 'Updating...' : 'Update Product'}
        </button>
      </form>
    </div>
  );
}