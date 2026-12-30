import { ImageResponse } from 'next/og';

/** The site's mark: contour rings closing on a minimum. */
export function renderMark(px: number) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', backgroundColor: '#15269b' }}>
        <svg width={px} height={px} viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="12.5" stroke="#ffffff" strokeWidth="2.4" fill="none" />
          <circle cx="17.5" cy="17" r="7.4" stroke="#ffffff" strokeWidth="2.4" fill="none" />
          <circle cx="18.6" cy="17.8" r="3.2" fill="#ffb224" />
        </svg>
      </div>
    ),
    { width: px, height: px }
  );
}
