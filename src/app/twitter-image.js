import { ImageResponse } from 'next/og';

export const alt = 'Sand Calculator — cubic yards, tons and bags';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#020617',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 92, fontWeight: 800 }}>Sand Calculator</div>
        <div style={{ fontSize: 44, color: '#2dd4bf', marginTop: 24 }}>
          Cubic yards · US tons · 50 lb bags
        </div>
        <div style={{ fontSize: 34, color: '#cbd5e1', marginTop: 28 }}>
          Free sand estimators for yards, pavers, pools and more
        </div>
        <div style={{ fontSize: 30, color: '#fbbf24', marginTop: 48 }}>sandcalculator.online</div>
      </div>
    ),
    size
  );
}
