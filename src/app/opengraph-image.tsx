import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt = 'Compli: compliance that runs itself. You approve.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BARS = [
  { width: 300, opacity: 1 },
  { width: 360, opacity: 0.7 },
  { width: 240, opacity: 0.45 },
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
          background: '#0a0a0b',
          color: '#ededed',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[38, 46, 30].map((w, i) => (
                <div key={i} style={{ display: 'flex', width: 50, height: 9, borderRadius: 5, background: '#26262b' }}>
                  <div style={{ width: w, height: 9, borderRadius: 5, background: '#0EA5E9', opacity: BARS[i].opacity }} />
                </div>
              ))}
            </div>
            <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>compli.in</div>
          </div>
          <div style={{ fontSize: 20, letterSpacing: 3, color: '#8b8b93' }}>AGENTIC COMPLIANCE · BUILT IN INDIA</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 600, letterSpacing: -3, lineHeight: 1.02 }}>Compliance that runs itself.</div>
          <div style={{ fontSize: 92, fontWeight: 600, letterSpacing: -3, lineHeight: 1.02, color: '#8b8b93' }}>You approve.</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #26262b', paddingTop: 28, fontSize: 22, gap: 40, color: '#a1a1a6' }}>
          <div>A knowledge graph of your company, with AI agents working on it.</div>
          <div style={{ color: '#ededed', whiteSpace: 'nowrap' }}>DPDP · CERT-In · ISO 27001 · SOC 2</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
