export default function PaymentFailPage() {
  return (
    <div style={page}>
      <div style={card}>
        
        {/* ICON */}
        <div style={icon}>⚠️</div>

        {/* TITLE */}
        <h1 style={title}>Payment Failed</h1>

        {/* MESSAGE */}
        <p style={text}>
          Your payment could not be completed.  
          Please try again or choose a different payment method.
        </p>

        {/* BUTTON */}
        <a href="/checkout" style={{ textDecoration: 'none' }}>
          <button style={btn}>
            Try Again
          </button>
        </a>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: '#0f172a',
  fontFamily: 'Arial, sans-serif',
  color: 'white',
  padding: '20px',
};

const card = {
  width: '100%',
  maxWidth: '420px',
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '16px',
  padding: '35px',
  textAlign: 'center',
};

const icon = {
  fontSize: '55px',
  marginBottom: '15px',
};

const title = {
  fontSize: '26px',
  marginBottom: '10px',
};

const text = {
  color: '#94a3b8',
  fontSize: '14px',
  lineHeight: '1.6',
  marginBottom: '25px',
};

const btn = {
  width: '100%',
  padding: '14px',
  borderRadius: '10px',
  border: 'none',
  background: '#ef4444',
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer',
};