import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt = 'Compli: compliance that runs itself. You approve.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BARS = [
  { width: 38, color: '#3a36db' },
  { width: 46, color: '#3a36db' },
  { width: 30, color: '#8f8cf5' },
];

/** The card shown when compli.in is shared in chat or on social media. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#f5f2ea',
          color: '#15140f',
          fontFamily: 'system-ui, sans-serif',
          border: '12px solid #efe9e0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {BARS.map((bar, i) => (
                <div key={i} style={{ display: 'flex', width: 50, height: 9, borderRadius: 5, background: '#e4e4e7' }}>
                  <div style={{ width: bar.width, height: 9, borderRadius: 5, background: bar.color }} />
                </div>
              ))}
            </div>
            <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>compli.in</div>
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: 2,
              color: '#52525b',
              border: '1px solid #d4d4d8',
              background: '#ffffff',
              borderRadius: 999,
              padding: '8px 18px',
            }}
          >
            AGENTIC COMPLIANCE · BUILT IN INDIA
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, fontWeight: 400, letterSpacing: -3, lineHeight: 1.04 }}>Compliance that runs itself.</div>
          <div style={{ fontSize: 88, fontWeight: 400, letterSpacing: -3, lineHeight: 1.04, color: '#3a36db' }}>You approve.</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #e4e4e7', paddingTop: 28, fontSize: 22, gap: 40, color: '#52525b' }}>
          <div>A knowledge graph of your company, with AI agents working on it.</div>
          <div style={{ color: '#09090b', fontWeight: 600, whiteSpace: 'nowrap' }}>DPDP · CERT-In · ISO 27001 · SOC 2</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
