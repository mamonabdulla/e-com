'use client';

import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('role');

    router.push('/login');
  };

  return (
    <div style={page}>
      
      {/* HEADER */}
      <div style={header}>
        <h1 style={{ margin: 0, fontSize: '34px' }}>
          👨‍💼 Admin Dashboard
        </h1>

        <p style={{ color: '#94a3b8', marginTop: '6px' }}>
          Manage your store efficiently
        </p>
      </div>

      {/* GRID */}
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

      {/* LOGOUT BUTTON (BOTTOM LEFT FIXED) */}
      <button onClick={handleLogout} style={logoutBtn}>
        🚪 Logout
      </button>

    </div>
  );
}

/* ================= CARD COMPONENT ================= */

function Card({ title, desc, icon, onClick }: any) {
  return (
    <div style={card} onClick={onClick}>
      <div style={{ fontSize: '30px' }}>{icon}</div>

      <h3 style={{ margin: '10px 0 5px' }}>{title}</h3>

      <p style={{ color: '#94a3b8', fontSize: '13px' }}>
        {desc}
      </p>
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
  marginBottom: '30px',
};

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '20px',
};

const card = {
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  padding: '25px',
  cursor: 'pointer',
  transition: '0.2s',
};

/* LOGOUT BUTTON STYLE */
const logoutBtn = {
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