import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <head>
        <title>Page Not Found — Iffah Sayed</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0B1120',
          color: '#F8FAFC',
          fontFamily: 'sans-serif',
          gap: '1rem',
        }}
      >
        <h1 style={{ fontSize: '3rem', margin: 0 }}>404</h1>
        <p style={{ color: '#94A3B8', margin: 0 }}>Page Not Found</p>
        <Link href="/" style={{ color: '#60A5FA', textDecoration: 'underline' }}>
          Return Home
        </Link>
      </div>
    </>
  );
}
