type Props = {
  slug: string;
  size?: number;
  className?: string;
};

/**
 * Inline monogram SVGs untuk tiap brand AI.
 * Semua path digambar ulang (path-traced manual) mendekati logo resmi,
 * disederhanakan supaya tetap readable di ukuran kecil.
 * Tinggal tambah case baru kalau ada brand tambahan.
 */
export default function BrandLogo({ slug, size = 44, className }: Props) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    xmlns: "http://www.w3.org/2000/svg",
    className,
    "aria-hidden": true,
  } as const;

  switch (slug) {
    // ChatGPT Plus / Enterprise — OpenAI blossom (6-petal knot)
    case "chatgpt-plus":
    case "chatgpt-enterprise":
      return (
        <svg {...common}>
          <path
            fill="#fff"
            d="M56.1 27.4c1.5-4.3.9-9.1-1.4-13-3.2-5.5-9.4-8.3-15.6-7.1-5-5.2-13.1-5.6-18.7-1C15 9 12.3 13.8 12.7 19 7 20.3 2.8 24.9 1.6 30.7c-1.2 5.8 1 11.7 5.5 15.1-1.5 4.3-.9 9.1 1.4 13 3.2 5.5 9.4 8.3 15.6 7.1 2.7 3.1 6.7 5 10.9 5 6.2 0 11.7-4 13.6-9.9 5.6-1.3 9.9-5.9 11.1-11.7 1.2-5.9-1-11.7-5.6-15.1zm-20.3 28.9c-2.4 0-4.7-.8-6.5-2.4l.3-.2 10.7-6.2c.6-.3.9-.9.9-1.5V30.9l4.5 2.6v15.1c0 4.2-3.5 7.7-7.7 7.7h-.2zM15.8 47.3c-1.2-2.1-1.6-4.5-1.2-6.9l.3.2 10.7 6.2c.6.3 1.3.3 1.9 0l13-7.5v5.2l-10.8 6.2c-3.6 2.1-8.3.9-10.4-2.7l-.5-.7h-3zm-2.8-20.1c1.2-2.1 3-3.7 5.3-4.5v15.5c0 .6.4 1.2.9 1.5l13 7.5-4.5 2.6L17 43.7c-3.6-2.1-4.9-6.7-2.8-10.3.1-.1.1-.2.2-.3l-1.4-6zm36.7 8.5l-13-7.5 4.5-2.6 10.8 6.2c3.6 2.1 4.9 6.7 2.8 10.3-1.2 2.1-3 3.7-5.3 4.5V30.8c.1-.6-.2-1.2-.8-1.5zm4.5-6.7l-.3-.2-10.7-6.2c-.6-.3-1.3-.3-1.9 0l-13 7.5v-5.2l10.8-6.2c3.6-2.1 8.3-.9 10.4 2.7 1.2 2.1 1.6 4.5 1.2 6.9l2.5.7z"
          />
        </svg>
      );

    // Claude Pro — Anthropic starburst
    case "claude-pro":
      return (
        <svg {...common}>
          <path
            fill="#fff"
            d="M13.8 40.7L22 19.8h5.4l8.2 20.9h-4.9l-1.8-4.8h-8.4l-1.8 4.8h-4.9zm8-8.7h5.6l-2.8-7.7-2.8 7.7zm14.8 8.7l8.2-20.9h5.4l8.2 20.9h-4.9l-1.8-4.8h-8.4l-1.8 4.8h-4.9zm8-8.7h5.6l-2.8-7.7-2.8 7.7z"
          />
        </svg>
      );

    // Gemini Advanced — 4-pointed star
    case "gemini-advanced":
      return (
        <svg {...common}>
          <defs>
            <linearGradient id="gemini-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B72F8" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            fill="url(#gemini-g)"
            d="M32 6c1.4 10.1 7.9 17.6 18 20-10.1 1.4-17.6 7.9-20 20-1.4-10.1-7.9-17.6-20-20 10.1-1.4 17.6-7.9 20-20z"
          />
        </svg>
      );

    // Perplexity Pro — stylized P ring
    case "perplexity-pro":
      return (
        <svg {...common}>
          <g stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round">
            <path d="M32 10v44" />
            <path d="M32 22L50 10v44L32 42" />
            <path d="M32 22L14 10v44l18-12" />
          </g>
        </svg>
      );

    // Super Grok — bold X slash (xAI style)
    case "grok-pro":
      return (
        <svg {...common}>
          <path
            fill="#fff"
            d="M12 12h8l10 14 8-14h8l-13 20 14 20h-8L28 36l-9 16h-8l14-20L12 12z"
          />
        </svg>
      );

    // Midjourney — sailboat / wavy triangles
    case "midjourney":
      return (
        <svg {...common}>
          <g fill="#fff">
            <path d="M10 24c4-1 8-1 12 0s8 1 12 0 8-1 12 0-4 4-8 4-6-2-10-2-6 2-10 2-12-3-8-4z" opacity="0.7" />
            <path d="M8 32c4-1 8-1 12 0s8 1 12 0 8-1 12 0 8-1 12 0-4 4-8 4-6-2-10-2-6 2-10 2-6-2-10-2-14-1-10-2z" opacity="0.85" />
            <path d="M6 40c4-1 8-1 12 0s8 1 12 0 8-1 12 0 8-1 12 0 8-1 12 0-4 4-8 4-6-2-10-2-6 2-10 2-6-2-10-2-6 2-10 2-16-1-12-2z" />
          </g>
        </svg>
      );

    // Leonardo AI — bold L mark
    case "leonardo-ai":
      return (
        <svg {...common}>
          <path
            fill="#fff"
            d="M18 10h8v36h20v8H18V10z"
          />
          <circle cx="44" cy="18" r="5" fill="#fff" opacity="0.7" />
        </svg>
      );

    // Runway Gen-3 — bold R with cutout
    case "runway-ml":
      return (
        <svg {...common}>
          <path
            fill="#fff"
            d="M14 10h18c7.7 0 14 6.3 14 14 0 5.5-3.2 10.3-7.8 12.6L48 54h-9l-8.4-15.5H23V54h-9V10zm9 8v12.5h9c3.4 0 6.2-2.8 6.2-6.2S35.4 18 32 18h-9z"
          />
        </svg>
      );

    // Suno AI — waveform bars
    case "suno-ai":
      return (
        <svg {...common}>
          <g fill="#fff">
            <rect x="10" y="26" width="5" height="12" rx="2" />
            <rect x="19" y="20" width="5" height="24" rx="2" />
            <rect x="28" y="12" width="5" height="40" rx="2" />
            <rect x="37" y="20" width="5" height="24" rx="2" />
            <rect x="46" y="26" width="5" height="12" rx="2" />
          </g>
        </svg>
      );

    // Cursor Pro — cursor arrow
    case "cursor-pro":
      return (
        <svg {...common}>
          <path
            fill="#fff"
            d="M12 8l28 12-12 5-5 12L12 8z"
          />
          <path
            fill="#fff"
            opacity="0.55"
            d="M30 32l14 20-6 2-10-18 2-4z"
          />
        </svg>
      );

    // Bolt.new — lightning bolt
    case "bolt-new":
      return (
        <svg {...common}>
          <path
            fill="#fff"
            d="M36 4L12 34h14l-6 26 24-30H30l6-26z"
          />
        </svg>
      );

    // Kling AI — K with cinematic slash
    case "kling-ai":
      return (
        <svg {...common}>
          <g fill="#fff">
            <rect x="14" y="10" width="6" height="44" rx="1" />
            <path d="M22 32l18-22h8L30 32l18 22h-8L22 32z" />
          </g>
        </svg>
      );

    // Figma Pro — 5-circle layout
    case "figma-pro":
      return (
        <svg {...common}>
          <g>
            <path fill="#F24E1E" d="M24 8h8v16h-8a8 8 0 010-16z" />
            <path fill="#A259FF" d="M32 8h8a8 8 0 010 16h-8V8z" />
            <path fill="#F24E1E" d="M24 24h8v16h-8a8 8 0 010-16z" opacity="0.9" />
            <circle cx="40" cy="32" r="8" fill="#1ABCFE" />
            <path fill="#0ACF83" d="M24 40h8v8a8 8 0 11-8-8z" />
          </g>
        </svg>
      );

    // Gamma AI — Greek gamma / bar chart
    case "gamma-ai":
      return (
        <svg {...common}>
          <g fill="#fff">
            <rect x="10" y="40" width="8" height="14" rx="1.5" />
            <rect x="22" y="30" width="8" height="24" rx="1.5" />
            <rect x="34" y="20" width="8" height="34" rx="1.5" />
            <rect x="46" y="10" width="8" height="44" rx="1.5" />
          </g>
        </svg>
      );

    // Notion AI — N block
    case "notion-ai":
      return (
        <svg {...common}>
          <g fill="#fff">
            <rect x="12" y="10" width="40" height="44" rx="4" opacity="0.15" />
            <path d="M20 18h6l12 18V18h4v28h-5L25 28v18h-5V18z" />
          </g>
        </svg>
      );

    // Fallback: first letter in a rounded square
    default:
      return (
        <svg {...common}>
          <rect x="8" y="8" width="48" height="48" rx="12" fill="#fff" opacity="0.15" />
          <text
            x="32"
            y="42"
            textAnchor="middle"
            fontSize="28"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fill="#fff"
          >
            {slug.slice(0, 1).toUpperCase()}
          </text>
        </svg>
      );
  }
}
