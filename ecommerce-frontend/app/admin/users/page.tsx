'use client';

import type { CSSProperties } from 'react';
import { useCallback, useEffect, useState } from 'react';
import api from '@/services/api';

type UserRole = 'admin' | 'user' | string;

type User = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string | null;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingUserId, setDeletingUserId] =
    useState<number | null>(null);

  const fetchUsers = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get<User[]>('/user');
      setUsers(response.data);
    } catch (error: unknown) {
      console.error('Failed to load users:', error);
      setError('Failed to load users.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchUsers();
  }, [fetchUsers]);

  const deleteUser = async (id: number): Promise<void> => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this user?',
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingUserId(id);
      setError('');

      await api.delete(`/user/${id}`);
      await fetchUsers();
    } catch (error: unknown) {
      console.error('Failed to delete user:', error);
      setError('Failed to delete user.');
    } finally {
      setDeletingUserId(null);
    }
  };

  if (loading) {
    return (
      <div style={page}>
        <p style={loadingText}>Loading users...</p>
      </div>
    );
  }

  return (
    <div style={page}>
      {/* Header */}
      <div style={header}>
        <h1 style={heading}>👥 Users Management</h1>

        <p style={subheading}>
          Manage registered customers and admins
        </p>
      </div>

      {error && <div style={errorMessage}>{error}</div>}

      {/* Empty state */}
      {users.length === 0 ? (
        <div style={empty}>
          <h3 style={emptyHeading}>No users found</h3>

          <p style={emptyText}>
            Users will appear here once they register
          </p>
        </div>
      ) : (
        <div style={grid}>
          {users.map((user) => {
            const isDeleting = deletingUserId === user.id;

            return (
              <article key={user.id} style={card}>
                {/* User header */}
                <div style={topRow}>
                  <div>
                    <h3 style={userName}>
                      {user.name || 'Unnamed User'}
                    </h3>

                    <p style={userEmail}>{user.email}</p>
                  </div>

                  <span style={getBadgeStyle(user.role)}>
                    {user.role || 'user'}
                  </span>
                </div>

                {/* Details */}
                <p style={meta}>
                  Joined:{' '}
                  {user.createdAt
                    ? new Date(
                        user.createdAt,
                      ).toLocaleDateString()
                    : 'N/A'}
                </p>

                {/* Action */}
                <button
                  type="button"
                  onClick={() => void deleteUser(user.id)}
                  style={{
                    ...deleteButton,
                    opacity: isDeleting ? 0.6 : 1,
                  }}
                  disabled={isDeleting}
                >
                  {isDeleting
                    ? 'Deleting...'
                    : '🗑 Delete User'}
                </button>
              </article>
            );
          })}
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

const topRow: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '10px',
};

const userName: CSSProperties = {
  margin: 0,
};

const userEmail: CSSProperties = {
  color: '#94a3b8',
  fontSize: '13px',
  marginTop: '6px',
  marginBottom: 0,
  overflowWrap: 'anywhere',
};

const meta: CSSProperties = {
  color: '#94a3b8',
  fontSize: '13px',
  marginBottom: '15px',
};

const deleteButton: CSSProperties = {
  width: '100%',
  padding: '10px',
  borderRadius: '10px',
  border: 'none',
  background: '#ef4444',
  color: 'white',
  cursor: 'pointer',
  fontWeight: 'bold',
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

const getBadgeStyle = (
  role: UserRole,
): CSSProperties => ({
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
  background:
    role?.toLowerCase() === 'admin'
      ? '#ef4444'
      : '#22c55e',
  color: 'white',
  textTransform: 'capitalize',
  whiteSpace: 'nowrap',
});