'use client';

import { useEffect, useState } from 'react';
import api from '@/services/api';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/user');
      setUsers(res.data);
    } catch (err) {
      console.log(err);
      alert('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id: number) => {
    try {
      const confirmDelete = confirm(
        'Are you sure you want to delete this user?'
      );

      if (!confirmDelete) return;

      await api.delete(`/user/${id}`);
      alert('User deleted successfully');
      fetchUsers();
    } catch (err) {
      console.log(err);
      alert('Failed to delete user');
    }
  };

  if (loading) {
    return (
      <div style={page}>
        <p style={{ color: '#cbd5e1' }}>Loading users...</p>
      </div>
    );
  }

  return (
    <div style={page}>

      {/* HEADER */}
      <div style={header}>
        <h1 style={{ margin: 0, fontSize: '34px' }}>
          👥 Users Management
        </h1>

        <p style={{ color: '#94a3b8', marginTop: '6px' }}>
          Manage registered customers and admins
        </p>
      </div>

      {/* EMPTY STATE */}
      {users.length === 0 ? (
        <div style={empty}>
          <h3>No users found</h3>
          <p style={{ color: '#94a3b8' }}>
            Users will appear here once they register
          </p>
        </div>
      ) : (
        <div style={grid}>
          {users.map((user) => (
            <div key={user.id} style={card}>

              {/* USER HEADER */}
              <div style={topRow}>
                <div>
                  <h3 style={{ margin: 0 }}>{user.name}</h3>
                  <p style={{ color: '#94a3b8', fontSize: '13px' }}>
                    {user.email}
                  </p>
                </div>

                <span style={badge(user.role)}>
                  {user.role}
                </span>
              </div>

              {/* DETAILS */}
              <p style={meta}>
                Joined:{' '}
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : 'N/A'}
              </p>

              {/* ACTION */}
              <button
                onClick={() => deleteUser(user.id)}
                style={deleteBtn}
              >
                🗑 Delete User
              </button>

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

const topRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '10px',
};

const meta = {
  color: '#94a3b8',
  fontSize: '13px',
  marginBottom: '15px',
};

const deleteBtn = {
  width: '100%',
  padding: '10px',
  borderRadius: '10px',
  border: 'none',
  background: '#ef4444',
  color: 'white',
  cursor: 'pointer',
  fontWeight: 'bold',
};

const empty = {
  padding: '40px',
  textAlign: 'center',
  background: '#111827',
  borderRadius: '12px',
  border: '1px solid rgba(255,255,255,0.08)',
};

const badge = (role: string) => ({
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
  background: role === 'admin' ? '#ef4444' : '#22c55e',
  color: 'white',
});