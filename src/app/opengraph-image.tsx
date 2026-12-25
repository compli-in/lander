import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt = 'compli.in: finding the gap is only half the job.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The card shown when compli.in is shared in chat or on social media. */
export default async function OgImage() {
  const [bold, regular, logoSvg] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/fonts/DMSans_700Bold.ttf')),
    readFile(join(process.cwd(), 'src/assets/fonts/DMSans_400Regular.ttf')),
    readFile(join(process.cwd(), 'public/brand/compli-ink.svg'), 'utf8'),
  ]);
  const logo = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString('base64')}`;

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
          background: '#FAF6EF',
          color: '#111113',
          fontFamily: 'DM Sans',
          border: '12px solid #DCE7EF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <img src={logo} width={335} height={80} alt="" />
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 2,
              color: '#343438',
              border: '1px solid #d4d4d8',
              background: '#ffffff',
              borderRadius: 999,
              padding: '8px 18px',
            }}
          >
            SECURITY COMPLIANCE · BUILT IN INDIA
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1.04 }}>Finding the gap is</div>
          <div style={{ display: 'flex', fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1.04 }}>only half the job<span style={{ color: '#FF6900' }}>.</span></div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #e4e4e7', paddingTop: 28, fontSize: 22, gap: 40, color: '#343438' }}>
          <div>AI collects the evidence. Specialists help you fix the gaps.</div>
          <div style={{ color: '#111113', fontWeight: 600, whiteSpace: 'nowrap' }}>DPDP · CERT-In · ISO 27001 · SOC 2</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'DM Sans', data: bold, weight: 700, style: 'normal' },
        { name: 'DM Sans', data: regular, weight: 400, style: 'normal' },
      ],
    }
  );
}
