'use client';

import type { CSSProperties } from 'react';
import { useRouter } from 'next/navigation';

type CardProps = {
  title: string;
  desc: string;
  icon: string;
  onClick: () => void;
};

export default function AdminPage() {
  const router = useRouter();

  const handleLogout = (): void => {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('role');

    router.push('/login');
  };

  return (
    <div style={page}>
      {/* Header */}
      <div style={header}>
        <h1 style={{ margin: 0, fontSize: '34px' }}>
          👨‍💼 Admin Dashboard
        </h1>

        <p style={{ color: '#94a3b8', marginTop: '6px' }}>
          Manage your store efficiently
        </p>
      </div>

      {/* Dashboard cards */}
      <div style={grid}>
        <Card
          title="Create Product"
          desc="Add new items to your store"
          icon="➕"
          onClick={() => router.push('/admin/products/create')}
        />

        <Card
          title="Manage Products"
          desc="Edit or delete existing products"
          icon="📦"
          onClick={() => router.push('/admin/products')}
        />

        <Card
          title="Manage Users"
          desc="View and manage customers"
          icon="👥"
          onClick={() => router.push('/admin/users')}
        />
      </div>

      {/* Logout button */}
      <button
        type="button"
        onClick={handleLogout}
        style={logoutBtn}
      >
        🚪 Logout
      </button>
    </div>
  );
}

function Card({
  title,
  desc,
  icon,
  onClick,
}: CardProps) {
  return (
    <button
      type="button"
      style={card}
      onClick={onClick}
    >
      <span style={{ fontSize: '30px' }}>{icon}</span>

      <span style={cardTitle}>{title}</span>

      <span style={cardDescription}>{desc}</span>
    </button>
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
  marginBottom: '30px',
};

const grid: CSSProperties = {
  display: 'grid',
  gridTemplateColumns:
    'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '20px',
};

const card: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  textAlign: 'left',
  background: '#111827',
  color: 'white',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  padding: '25px',
  cursor: 'pointer',
  fontFamily: 'inherit',
};

const cardTitle: CSSProperties = {
  margin: '10px 0 5px',
  fontSize: '18px',
  fontWeight: 700,
};

const cardDescription: CSSProperties = {
  color: '#94a3b8',
  fontSize: '13px',
};

const logoutBtn: CSSProperties = {
  position: 'fixed',
  bottom: '20px',
  left: '20px',
  padding: '12px 18px',
  borderRadius: '12px',
  border: 'none',
  background: '#ef4444',
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer',
  boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
};