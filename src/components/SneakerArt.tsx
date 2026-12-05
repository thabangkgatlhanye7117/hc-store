import type { Product } from "@/lib/types";

/** Placeholder sneaker silhouette, recoloured per product. Replaced by real photos via product.images. */
export function SneakerArt({ art, title }: { art: Product["art"]; title?: string }) {
  return (
    <svg viewBox="0 0 420 220" role="img" aria-label={title ?? "Sneaker"} style={{ filter: "drop-shadow(0 14px 14px rgba(0,0,0,.45))" }}>
      {/* midsole */}
      <path d="M26 142 L392 134 L398 154 Q398 172 378 174 L52 178 Q28 178 26 158 Z" fill={art.sole} />
      <path d="M26 156 Q150 166 398 154" fill="none" stroke="rgba(0,0,0,.18)" strokeWidth="3" />
      {/* upper */}
      <path d="M44 138 C42 104 50 74 64 58 C74 46 96 48 116 50 C138 52 146 66 168 78 C196 92 236 94 276 102 C326 112 380 114 394 138 Z" fill={art.body} />
      {/* toe cap */}
      <path d="M300 106 C344 110 382 118 394 138 L296 138 Z" fill={art.accent} opacity=".9" />
      {/* heel tab and overlay */}
      <path d="M44 138 C42 108 48 82 60 64 L96 66 C86 90 84 116 88 138 Z" fill={art.accent} opacity=".9" />
      {/* side stripe */}
      <path d="M130 118 C180 100 232 108 262 130 L246 136 C220 120 176 114 140 128 Z" fill={art.accent} opacity=".85" />
      {/* laces */}
      <g stroke="rgba(0,0,0,.45)" strokeWidth="3.5" strokeLinecap="round">
        <path d="M150 74 L172 90" /><path d="M170 66 L194 84" /><path d="M192 66 L218 84" /><path d="M214 72 L242 88" />
      </g>
      {/* sole line and heel shadow */}
      <path d="M44 138 L394 138" stroke="rgba(0,0,0,.25)" strokeWidth="2" />
    </svg>
  );
}
