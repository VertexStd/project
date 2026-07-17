"use client";

interface FaceCanvasProps {
  foundation?: string;
  lips?: string;
  blush?: string;
  eyeshadow?: string;
  eyeliner?: string;
  intensity: number;
  /** When set, shows the user's photo with live makeup overlays. */
  photoSrc?: string | null;
}

/**
 * Virtual try-on preview. Uses the user's uploaded/captured photo when
 * available, otherwise falls back to a stylized SVG face placeholder.
 */
export function FaceCanvas({
  foundation,
  lips,
  blush,
  eyeshadow,
  eyeliner,
  intensity,
  photoSrc,
}: FaceCanvasProps) {
  const a = intensity;

  if (photoSrc) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt="Your photo with virtual makeup applied"
          className="h-full w-full object-cover"
        />
        {foundation && (
          <div
            className="pointer-events-none absolute inset-0 mix-blend-soft-light"
            style={{ backgroundColor: foundation, opacity: a * 0.38 }}
          />
        )}
        {blush && (
          <>
            <div
              className="pointer-events-none absolute top-[42%] left-[12%] h-20 w-20 rounded-full blur-2xl mix-blend-multiply"
              style={{ backgroundColor: blush, opacity: a * 0.55 }}
            />
            <div
              className="pointer-events-none absolute top-[42%] right-[12%] h-20 w-20 rounded-full blur-2xl mix-blend-multiply"
              style={{ backgroundColor: blush, opacity: a * 0.55 }}
            />
          </>
        )}
        {eyeshadow && (
          <>
            <div
              className="pointer-events-none absolute top-[30%] left-[22%] h-8 w-14 rounded-full blur-lg mix-blend-multiply"
              style={{ backgroundColor: eyeshadow, opacity: a * 0.65 }}
            />
            <div
              className="pointer-events-none absolute top-[30%] right-[22%] h-8 w-14 rounded-full blur-lg mix-blend-multiply"
              style={{ backgroundColor: eyeshadow, opacity: a * 0.65 }}
            />
          </>
        )}
        {eyeliner && (
          <>
            <div
              className="pointer-events-none absolute top-[33%] left-[24%] h-1 w-12 rounded-full blur-[1px]"
              style={{ backgroundColor: eyeliner, opacity: a * 0.85 }}
            />
            <div
              className="pointer-events-none absolute top-[33%] right-[24%] h-1 w-12 rounded-full blur-[1px]"
              style={{ backgroundColor: eyeliner, opacity: a * 0.85 }}
            />
          </>
        )}
        {lips && (
          <div
            className="pointer-events-none absolute bottom-[30%] left-1/2 h-10 w-20 -translate-x-1/2 rounded-full blur-md mix-blend-multiply"
            style={{ backgroundColor: lips, opacity: a * 0.75 }}
          />
        )}
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 400 500"
      className="h-full w-full"
      role="img"
      aria-label="Virtual try-on preview"
    >
      <defs>
        <radialGradient id="bg" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#fbf6f0" />
          <stop offset="100%" stopColor="#e7d9c4" />
        </radialGradient>
        <radialGradient id="cheekL" cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor={blush ?? "transparent"}
            stopOpacity={blush ? a * 0.7 : 0}
          />
          <stop
            offset="100%"
            stopColor={blush ?? "transparent"}
            stopOpacity={0}
          />
        </radialGradient>
        <radialGradient id="cheekR" cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor={blush ?? "transparent"}
            stopOpacity={blush ? a * 0.7 : 0}
          />
          <stop
            offset="100%"
            stopColor={blush ?? "transparent"}
            stopOpacity={0}
          />
        </radialGradient>
      </defs>

      <rect width="400" height="500" fill="url(#bg)" />

      <path
        d="M200 70 C270 70 315 130 315 220 C315 320 265 420 200 440 C135 420 85 320 85 220 C85 130 130 70 200 70 Z"
        fill="#e7cdb4"
      />
      {foundation && (
        <path
          d="M200 70 C270 70 315 130 315 220 C315 320 265 420 200 440 C135 420 85 320 85 220 C85 130 130 70 200 70 Z"
          fill={foundation}
          opacity={a * 0.55}
        />
      )}

      <path
        d="M160 420 L160 470 L240 470 L240 420 Z"
        fill="#e3c6ab"
        opacity={0.7}
      />

      <ellipse cx="140" cy="255" rx="42" ry="30" fill="url(#cheekL)" />
      <ellipse cx="260" cy="255" rx="42" ry="30" fill="url(#cheekR)" />

      <path
        d="M120 175 Q150 165 178 175"
        stroke="#7a5a44"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M222 175 Q250 165 280 175"
        stroke="#7a5a44"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />

      {eyeshadow && (
        <>
          <path
            d="M118 195 Q150 178 182 195 Q150 205 118 195 Z"
            fill={eyeshadow}
            opacity={a * 0.75}
          />
          <path
            d="M218 195 Q250 178 282 195 Q250 205 218 195 Z"
            fill={eyeshadow}
            opacity={a * 0.75}
          />
        </>
      )}

      <ellipse cx="150" cy="200" rx="22" ry="12" fill="#fff" />
      <ellipse cx="250" cy="200" rx="22" ry="12" fill="#fff" />
      <circle cx="150" cy="200" r="8" fill="#5a3d2b" />
      <circle cx="250" cy="200" r="8" fill="#5a3d2b" />

      {eyeliner && (
        <>
          <path
            d="M128 194 Q150 186 172 192 L176 189"
            stroke={eyeliner}
            strokeWidth={2.5 + a * 2}
            fill="none"
            strokeLinecap="round"
            opacity={a}
          />
          <path
            d="M228 192 Q250 186 272 194 L276 191"
            stroke={eyeliner}
            strokeWidth={2.5 + a * 2}
            fill="none"
            strokeLinecap="round"
            opacity={a}
          />
        </>
      )}

      <path
        d="M200 210 L192 265 Q200 272 208 265"
        stroke="#d0a688"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      <path
        d="M170 320 Q185 312 200 316 Q215 312 230 320 Q215 340 200 342 Q185 340 170 320 Z"
        fill={lips ?? "#c98d7f"}
        opacity={lips ? 0.55 + a * 0.45 : 0.8}
      />
      <path
        d="M170 320 Q200 326 230 320"
        stroke="#a86e63"
        strokeWidth="1.5"
        fill="none"
        opacity={0.5}
      />
    </svg>
  );
}
