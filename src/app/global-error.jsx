'use client';

export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', textAlign: 'center', margin: 0 }}>
        <div>
          <h1 style={{ fontSize: '1.75rem' }}>Something went wrong</h1>
          <p style={{ color: '#555' }}>GreenBasket hit an unexpected problem.</p>
          <button onClick={() => reset()} style={{ marginTop: 16, padding: '10px 20px', borderRadius: 999, border: 0, background: '#1a7f3c', color: '#fff', cursor: 'pointer' }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
