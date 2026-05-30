export default function PaymentSuccessPage() {
  return (
    <div style={page}>
      <div style={card}>
        
        {/* ICON */}
        <div style={icon}>🎉</div>

        {/* TITLE */}
        <h1 style={title}>
          Payment Successful
        </h1>

        {/* MESSAGE */}
        <p style={text}>
          Your order has been placed successfully.  
          Thank you for shopping with us!
        </p>

        {/* BUTTON */}
        <a href="/" style={{ textDecoration: 'none' }}>
          <button style={btn}>
            Go Home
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
  color: '#22c55e',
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
  background: '#22c55e',
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer',
};