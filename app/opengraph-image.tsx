import { ImageResponse } from 'next/og';

export const alt =
  'logClerk — Managed Security Operations, SIEM & SOAR for Growing Businesses';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0B0D10',
          color: '#F4F6F8',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #1D4ED8 0%, #DC2626 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              LC
            </div>
            <span style={{ fontSize: '32px', fontWeight: 700 }}>logClerk</span>
          </div>
          <div
            style={{
              padding: '8px 18px',
              borderRadius: '999px',
              backgroundColor: '#161A20',
              border: '1px solid #DC2626',
              fontSize: '18px',
              color: '#60A5FA',
            }}
          >
            Blue &amp; Red Team Operations • SIEM + SOAR
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 700,
              lineHeight: 1.12,
              maxWidth: '980px',
            }}
          >
            Know when your business is under attack. Know what to do next.
          </div>
          <div
            style={{
              fontSize: '26px',
              color: '#9BA3AE',
              maxWidth: '920px',
              lineHeight: 1.4,
            }}
          >
            Continuous threat monitoring, plain-English incident correlation, and
            approval-gated response for Nigerian &amp; African SMEs and MSPs.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #262C34',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#9BA3AE',
          }}
        >
          <span>Windows • Linux • Active Directory • Firewalls • Cloud</span>
          <span style={{ color: '#F4F6F8', fontWeight: 600 }}>
            Predictable Naira Tiers from NGN 85,000 / mo
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
