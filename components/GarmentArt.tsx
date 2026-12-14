/**
 * GarmentArt
 * -------------------------------------------------------------
 * Original, procedurally-coloured SVG garment illustrations.
 * They replace stock photography so the project ships with zero
 * licensing risk. Each garment is a flat silhouette + a soft
 * shading layer + stitch details, drawn on a 200×240 canvas.
 *
 * Swap for real photos later by rendering <img> where this is used.
 */
import type { GarmentKind } from "@/lib/catalog";

const shapes: Record<GarmentKind, { body: string; details: string }> = {
  tee: {
    body: "M62 38 L84 30 Q100 44 116 30 L138 38 L170 66 L152 88 L138 78 L138 206 Q100 214 62 206 L62 78 L48 88 L30 66 Z",
    details: "M84 30 Q100 52 116 30 M62 78 L62 96 M138 78 L138 96",
  },
  shirt: {
    body: "M64 36 L86 28 L100 44 L114 28 L136 36 L170 70 L156 92 L140 82 L140 208 L60 208 L60 82 L44 92 L30 70 Z",
    details: "M100 44 L100 208 M86 28 L94 56 L100 44 L106 56 L114 28 M100 70 h0 M100 100 h0 M100 130 h0 M100 160 h0",
  },
  sweater: {
    body: "M60 40 L86 30 Q100 40 114 30 L140 40 L172 120 L174 182 L154 186 L146 104 L144 200 Q100 210 56 200 L54 104 L46 186 L26 182 L28 120 Z",
    details: "M86 30 Q100 50 114 30 M56 188 Q100 198 144 188 M30 172 L48 176 M152 176 L170 172",
  },
  jacket: {
    body: "M60 36 L88 28 L100 50 L112 28 L140 36 L172 116 L170 190 L150 192 L144 112 L144 208 L56 208 L56 112 L50 192 L30 190 L28 116 Z",
    details: "M100 50 L100 208 M88 28 L80 70 L100 92 M112 28 L120 70 L100 92 M66 140 h22 M112 140 h22 M100 110 h0",
  },
  coat: {
    body: "M62 30 L88 22 L100 48 L112 22 L138 30 L170 112 L168 200 L150 202 L146 110 L150 230 L50 230 L54 110 L50 202 L32 200 L30 112 Z",
    details: "M100 48 L100 230 M88 22 L78 74 L100 104 M112 22 L122 74 L100 104 M86 124 h0 M114 124 h0 M86 154 h0 M114 154 h0 M60 168 h26 M114 168 h26",
  },
  dress: {
    body: "M78 26 L92 26 Q100 40 108 26 L122 26 L126 66 Q118 86 122 100 L170 226 Q100 240 30 226 L78 100 Q82 86 74 66 Z",
    details: "M78 100 Q100 110 122 100 M92 26 L86 60 M108 26 L114 60",
  },
  skirt: {
    body: "M66 46 L134 46 L136 66 L172 206 Q100 222 28 206 L64 66 Z",
    details: "M64 66 L136 66 M88 70 L74 210 M112 70 L126 210 M100 70 L100 214",
  },
  trousers: {
    body: "M62 26 L138 26 L142 50 L156 222 L112 224 L100 92 L88 224 L44 222 L58 50 Z",
    details: "M58 50 L142 50 M100 50 L100 92 M76 54 L72 110 M124 54 L128 110",
  },
  shorts: {
    body: "M56 62 L144 62 L148 84 L168 168 L112 176 L100 120 L88 176 L32 168 L52 84 Z",
    details: "M52 84 L148 84 M100 84 L100 120 M70 88 L64 120 M130 88 L136 120",
  },
};

interface Props extends Omit<React.SVGProps<SVGSVGElement>, "color"> {
  kind: GarmentKind;
  color: string;
  tint?: string;
  className?: string;
  /** Show a soft floor shadow and floating decorative shapes */
  decorated?: boolean;
  title?: string;
}

export default function GarmentArt({ kind, color, tint, className = "", decorated = true, title, ...rest }: Props) {
  const s = shapes[kind];
  const id = `g-${kind}-${color.replace("#", "")}`;
  return (
    <svg
      viewBox="0 0 200 250"
      className={className}
      role="img"
      aria-label={title ?? `${kind} illustration`}
      preserveAspectRatio="xMidYMid meet"
      {...rest}
    >
      <defs>
        {/* Vertical light-to-shadow gradient gives the flat shape volume */}
        <linearGradient id={`${id}-shade`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
        <radialGradient id={`${id}-floor`}>
          <stop offset="0" stopColor="#000" stopOpacity=".22" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      {decorated && (
        <g aria-hidden>
          {tint && <circle cx="160" cy="44" r="26" fill={tint} opacity=".55" />}
          <circle cx="34" cy="196" r="10" fill="#111" opacity=".07" />
          <ellipse cx="100" cy="238" rx="70" ry="8" fill={`url(#${id}-floor)`} />
        </g>
      )}
      <g>
        <path d={s.body} fill={color} stroke="#111" strokeOpacity=".18" strokeWidth="1.2" strokeLinejoin="round" />
        <path d={s.body} fill={`url(#${id}-shade)`} />
        <path d={s.details} fill="none" stroke="#111" strokeOpacity=".28" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="0" />
      </g>
    </svg>
  );
}
