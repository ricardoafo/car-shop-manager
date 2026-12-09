import type { CSSProperties } from 'react';

type LogoVariant = 'wordmark' | 'lockup';

interface LogoProps {
  variant?: LogoVariant;
  size?: number;
  /** Reserved for future SEO callers. Not rendered as visible text. */
  establishedYear?: number;
  /** Short letters drawn in the mark. */
  wordmark?: string;
  className?: string;
  ariaLabel?: string;
}

const VIEWBOX_WIDTH = 340;
const VIEWBOX_HEIGHT = 112;

export function Logo({
  size = 48,
  className,
  ariaLabel = 'Talleres Ribera',
  wordmark = 'RBR',
}: LogoProps) {
  const isStroke = size < 32;
  const glyphClass = isStroke ? 'glyph-stroke' : 'glyph';
  const strokeProps = isStroke
    ? { fill: 'none', stroke: 'currentColor', strokeWidth: 4, strokeLinejoin: 'round' as const }
    : { fill: 'currentColor' };
  const stampFilter = isStroke ? undefined : 'url(#rbr-stamp)';

  const wrapperStyle: CSSProperties = { color: 'var(--color-foreground)' };

  return (
    <div
      className={['rbr-logo rbr-logo--stamp inline-flex items-center', className]
        .filter(Boolean)
        .join(' ')}
      style={wrapperStyle}
    >
      <svg
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        height={size}
        role="img"
        aria-label={ariaLabel}
        style={{ width: 'auto', display: 'block' }}
      >
        <defs>
          {/* Punch-stamp / casting-mark depth: bright top-edge + soft inner shadow. */}
          <filter id="rbr-stamp" x="-4%" y="-4%" width="108%" height="116%">
            {/* Top-edge highlight (cut-metal lip). */}
            <feFlood floodColor="white" floodOpacity="0.22" result="hi" />
            <feComposite in="hi" in2="SourceAlpha" operator="in" result="hiClip" />
            <feOffset in="hiClip" dy="1.2" result="hiShift" />
            {/* Inner shadow (debossed depth). */}
            <feGaussianBlur in="SourceAlpha" stdDeviation="0.8" result="blur" />
            <feOffset in="blur" dy="1.6" result="shadowOff" />
            <feFlood floodColor="black" floodOpacity="0.32" result="shadowColor" />
            <feComposite in="shadowColor" in2="shadowOff" operator="in" result="shadow" />
            <feComposite in="shadow" in2="SourceAlpha" operator="in" result="shadowIn" />
            {/* Stack: source + inner shadow (clipped) + top highlight. */}
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="shadowIn" />
              <feMergeNode in="hiShift" />
            </feMerge>
          </filter>
        </defs>

        {/* Tenant wordmark: three letters set in Archivo Black. */}
        <text
          className={glyphClass}
          x={VIEWBOX_WIDTH / 2}
          y="100"
          textAnchor="middle"
          fontFamily="var(--font-archivo-black), 'Archivo Black', ui-sans-serif, sans-serif"
          fontSize="112"
          letterSpacing="4"
          {...strokeProps}
          filter={stampFilter}
        >
          {wordmark}
        </text>
      </svg>

    </div>
  );
}
