import type { ReactNode } from "react";

export type InkScene =
  | "author"
  | "toll"
  | "letters"
  | "slush"
  | "treadmill"
  | "crown"
  | "tomb"
  | "doors"
  | "shard"
  | "houses"
  | "seat"
  | "shelf"
  | "book"
  | "coupon";

function Line({ d, w = 3.5 }: { d: string; w?: number }) {
  return <path d={d} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
}

function Fill({ d, tone = "crimson" }: { d: string; tone?: "crimson" | "gold" | "ink" }) {
  const fill = tone === "gold" ? "var(--cb-gold)" : tone === "ink" ? "currentColor" : "var(--cb-crimson)";
  return <path d={d} fill={fill} stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />;
}

const SCENES: Record<InkScene, ReactNode> = {
  author: (
    <>
      <Line d="M28 150 H292 V188 H28 Z" w={4} />
      <Line d="M48 150 V118 H96 V150" />
      <Fill d="M58 128 H86 V146 H58 Z" tone="gold" />
      <Line d="M64 134 H80 M64 139 H78" w={2} />
      <Line d="M150 150 V78" w={4} />
      <circle cx="150" cy="62" r="16" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <Line d="M150 78 C120 96 112 130 118 150" />
      <Line d="M150 92 C186 104 196 132 188 150" />
      <Line d="M132 88 C108 70 96 78 90 96" />
      <Fill d="M196 108 H248 V150 H196 Z" tone="crimson" />
      <Line d="M206 120 H238 M206 128 H232 M206 136 H236" w={2} />
      <Line d="M250 40 H300 V78 H250 Z" />
      <Line d="M258 52 H292 M258 62 H284" w={2} />
    </>
  ),
  toll: (
    <>
      <Line d="M20 168 H300" w={5} />
      <Line d="M40 168 L70 120 H130 L150 168" />
      <Line d="M78 120 V78 H122 V120" />
      <Fill d="M86 88 H114 V108 H86 Z" tone="gold" />
      <Line d="M92 98 H108" w={3} />
      <Line d="M150 132 H250" w={6} />
      <Fill d="M250 118 H292 V146 H250 Z" tone="crimson" />
      <Line d="M258 132 H284" w={3} />
      <Line d="M168 96 H210" />
      <Line d="M180 84 V108 M198 84 V108" w={2} />
    </>
  ),
  letters: (
    <>
      <Fill d="M36 70 H120 L104 118 H52 Z" tone="gold" />
      <Line d="M36 70 L78 100 L120 70" />
      <Fill d="M140 96 H230 L214 146 H156 Z" tone="crimson" />
      <Line d="M140 96 L185 126 L230 96" />
      <Line d="M250 54 H304 L290 96 H264 Z" />
      <Line d="M70 150 H150 M180 168 H270" w={2} />
      <circle cx="48" cy="150" r="6" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="200" cy="58" r="5" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="270" cy="150" r="7" fill="none" stroke="currentColor" strokeWidth="3" />
    </>
  ),
  slush: (
    <>
      <Fill d="M40 150 H280 V176 H40 Z" tone="ink" />
      <Line d="M58 150 V48 H250 V150" />
      <Line d="M70 64 H200 M70 78 H220 M70 92 H190 M70 106 H230 M70 120 H180 M70 134 H210" w={2} />
      <Fill d="M150 86 H268 V132 H176 Z" tone="crimson" />
      <Line d="M162 100 H250 M162 114 H230" w={2} />
      <Line d="M188 40 L210 18 L232 40" />
    </>
  ),
  treadmill: (
    <>
      <Line d="M36 160 H290" w={5} />
      <Line d="M70 160 C70 120 110 120 110 160" />
      <Line d="M210 160 C210 120 250 120 250 160" />
      <Line d="M90 140 H230" w={4} />
      <circle cx="150" cy="62" r="14" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <Line d="M150 78 L168 112 L196 100" />
      <Line d="M150 90 L124 118 L108 108" />
      <Line d="M164 118 L150 150 L128 138" />
      <Line d="M168 122 L196 148" />
      <Line d="M40 70 H70 M46 84 H78 M250 48 H292 M246 64 H284" w={2} />
      <Fill d="M250 90 H300 V124 H250 Z" tone="gold" />
    </>
  ),
  crown: (
    <>
      <Fill d="M70 120 L96 58 L128 100 L160 40 L192 100 L224 58 L250 120 Z" tone="gold" />
      <Line d="M78 132 H242" w={5} />
      <Line d="M96 58 L104 40 M160 40 V24 M224 58 L232 42" />
      <Line d="M118 108 L142 132 M176 108 L200 136" w={3} />
      <Fill d="M196 146 H286 V184 H196 Z" tone="crimson" />
      <Line d="M210 164 H272" w={3} />
    </>
  ),
  tomb: (
    <>
      <Line d="M40 176 H280" w={4} />
      <Line d="M70 176 V110 C70 60 250 60 250 110 V176" w={4} />
      <Line d="M96 176 V124 C96 92 224 92 224 124 V176" />
      <Fill d="M136 40 H184 L176 64 H144 Z" tone="crimson" />
      <Line d="M148 48 H160 L166 58 H154 Z" w={2} />
      <Line d="M120 176 V140 H200 V176" />
      <circle cx="168" cy="158" r="3" fill="currentColor" />
      <Line d="M48 90 H64 M256 90 H272 M160 28 V16" w={2} />
    </>
  ),
  doors: (
    <>
      <Line d="M36 36 H284 V184 H36 Z" w={4} />
      <Line d="M160 36 V184" w={4} />
      <Fill d="M52 56 H144 V168 H52 Z" tone="crimson" />
      <Line d="M64 72 H132 M64 88 H120 M64 104 H132" w={2} />
      <circle cx="126" cy="120" r="4" fill="var(--cb-gold)" stroke="currentColor" strokeWidth="2" />
      <Fill d="M176 56 H268 V168 H176 Z" tone="gold" />
      <Line d="M188 78 H256 M188 96 H240" w={2} />
      <circle cx="250" cy="120" r="4" fill="var(--cb-crimson)" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  shard: (
    <>
      <Fill d="M160 24 L230 90 L196 176 L110 150 L86 78 Z" tone="crimson" />
      <Line d="M160 24 L150 100 L196 176" />
      <Line d="M110 150 L150 100 L86 78" />
      <Line d="M40 48 H70 M250 40 H292 M36 150 H78" w={2} />
    </>
  ),
  houses: (
    <>
      <Line d="M24 176 H300" w={4} />
      <Fill d="M36 176 V100 H90 V176 Z" tone="crimson" />
      <Line d="M28 100 L63 68 L98 100" />
      <Fill d="M110 176 V78 H168 V176 Z" tone="gold" />
      <Line d="M102 78 L139 42 L176 78" />
      <Line d="M188 176 V112 H240 V176" />
      <Line d="M180 112 L214 80 L248 112" />
      <Fill d="M252 176 V90 H300 V176 Z" tone="ink" />
      <Line d="M246 90 L276 58 L306 90" />
    </>
  ),
  seat: (
    <>
      <Line d="M90 170 H230" w={5} />
      <Line d="M110 170 V120 H210 V170" />
      <Fill d="M100 78 H220 V120 H100 Z" tone="crimson" />
      <Line d="M100 78 V48 H220 V78" />
      <Line d="M128 56 H150 L156 68 H134 Z" w={2} />
      <Line d="M70 120 H110 M210 120 H250" w={4} />
      <Line d="M80 120 V170 M240 120 V170" />
    </>
  ),
  shelf: (
    <>
      <Line d="M30 70 H290 M30 130 H290 M30 180 H290" w={4} />
      <Fill d="M48 36 H78 V70 H48 Z" tone="crimson" />
      <Fill d="M90 28 H116 V70 H90 Z" tone="gold" />
      <Fill d="M130 44 H168 V70 H130 Z" tone="ink" />
      <Line d="M190 40 H250 V70 H190 Z" />
      <Fill d="M56 90 H100 V130 H56 Z" tone="gold" />
      <Line d="M120 96 H170 V130 H120 Z" />
      <Fill d="M190 86 H230 V130 H190 Z" tone="crimson" />
    </>
  ),
  book: (
    <>
      <Fill d="M78 36 H250 V176 H78 Z" tone="crimson" />
      <Line d="M78 36 H250 V176 H78 Z" w={4} />
      <Line d="M98 36 V176" w={4} />
      <Line d="M116 64 H220 M116 80 H200 M116 96 H214" w={2} />
      <Line d="M140 120 H190 L176 148 H154 Z" />
    </>
  ),
  coupon: (
    <>
      <Line d="M28 40 H292 V168 H28 Z" w={4} />
      <Line d="M28 108 H292" w={2} />
      <Fill d="M44 56 H120 V92 H44 Z" tone="crimson" />
      <Line d="M140 64 H260 M140 80 H230" w={2} />
      <Line d="M48 124 H200 M48 142 H160" w={2} />
      <Fill d="M220 122 H276 V156 H220 Z" tone="gold" />
    </>
  ),
};

export function Ink({ scene, label }: { scene: InkScene; label: string }) {
  return (
    <svg className="cb-ink" viewBox="0 0 320 200" role="img" aria-label={label}>
      <rect x="1" y="1" width="318" height="198" fill="var(--cb-ink-wash)" />
      {SCENES[scene]}
    </svg>
  );
}
