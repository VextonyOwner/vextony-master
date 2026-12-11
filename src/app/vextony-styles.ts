// ============================================================================
// VEXTONY ZERO-POSTCSS PRODUCTION STYLE SHEET
// Path: src/app/vextony-styles.ts
// ============================================================================

export const VEXTONY_CORE_CSS = `
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  background-color: #050811;
  color: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
  -webkit-font-smoothing: antialiased;
}
button, a { cursor: pointer; font-family: inherit; }
a { text-decoration: none; color: inherit; }
input { font-family: inherit; }

.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

.fixed { position: fixed; }
.sticky { position: sticky; }
.relative { position: relative; }
.absolute { position: absolute; }
.inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
.inset-x-0 { left: 0; right: 0; }
.top-0 { top: 0; }
.bottom-0 { bottom: 0; }
.right-2\\.5 { right: 0.625rem; }
.right-3 { right: 0.75rem; }
.top-1\\/2 { top: 50%; }
.-translate-y-1\\/2 { transform: translateY(-50%); }
.z-10 { z-index: 10; }
.z-40 { z-index: 40; }
.z-50 { z-index: 50; }
.pointer-events-none { pointer-events: none; }
.select-none { user-select: none; }
.overflow-hidden { overflow: hidden; }
.overflow-y-auto { overflow-y: auto; }
.overflow-x-auto { overflow-x: auto; }

.min-h-screen { min-height: 100vh; }
.h-full { height: 100%; }
.h-1 { height: 0.25rem; }
.h-1\\.5 { height: 0.375rem; }
.h-8 { height: 2rem; }
.h-9 { height: 2.25rem; }
.w-full { width: 100%; }
.w-2 { width: 0.5rem; }
.w-7 { width: 1.75rem; }
.w-8 { width: 2rem; }
.w-9 { width: 2.25rem; }
.max-w-6xl { max-width: 72rem; }
.max-w-3xl { max-width: 48rem; }
.max-w-lg { max-width: 32rem; }
.mx-auto { margin-left: auto; margin-right: auto; }
.my-3 { margin-top: 0.75rem; margin-bottom: 0.75rem; }
.my-4 { margin-top: 1rem; margin-bottom: 1rem; }
.mt-1 { margin-top: 0.25rem; }
.mt-1\\.5 { margin-top: 0.375rem; }
.mt-3 { margin-top: 0.75rem; }
.mt-4 { margin-top: 1rem; }
.mt-5 { margin-top: 1.25rem; }
.mt-7 { margin-top: 1.75rem; }
.mt-8 { margin-top: 2rem; }
.mb-1 { margin-bottom: 0.25rem; }
.mb-1\\.5 { margin-bottom: 0.375rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-2\\.5 { margin-bottom: 0.625rem; }
.mb-3 { margin-bottom: 0.75rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-5 { margin-bottom: 1.25rem; }
.mb-6 { margin-bottom: 1.5rem; }
.ml-1\\.5 { margin-left: 0.375rem; }
.p-1 { padding: 0.25rem; }
.p-1\\.5 { padding: 0.375rem; }
.p-2 { padding: 0.5rem; }
.p-3 { padding: 0.75rem; }
.p-3\\.5 { padding: 0.875rem; }
.p-4 { padding: 1rem; }
.p-5 { padding: 1.25rem; }
.p-6 { padding: 1.5rem; }
.p-8 { padding: 2rem; }
.px-2 { padding-left: 0.5rem; padding-right: 0.5rem; }
.px-2\\.5 { padding-left: 0.625rem; padding-right: 0.625rem; }
.px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
.px-3\\.5 { padding-left: 0.875rem; padding-right: 0.875rem; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.px-5 { padding-left: 1.25rem; padding-right: 1.25rem; }
.px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
.py-0\\.5 { padding-top: 0.125rem; padding-bottom: 0.125rem; }
.py-1 { padding-top: 0.25rem; padding-bottom: 0.25rem; }
.py-1\\.5 { padding-top: 0.375rem; padding-bottom: 0.375rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.py-2\\.5 { padding-top: 0.625rem; padding-bottom: 0.625rem; }
.py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
.py-4 { padding-top: 1rem; padding-bottom: 1rem; }
.py-5 { padding-top: 1.25rem; padding-bottom: 1.25rem; }
.py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
.pt-3 { padding-top: 0.75rem; }
.pb-2\\.5 { padding-bottom: 0.625rem; }
.pb-3 { padding-bottom: 0.75rem; }
.pb-3\\.5 { padding-bottom: 0.875rem; }
.pb-24 { padding-bottom: 6rem; }
.pb-28 { padding-bottom: 7rem; }

.flex { display: flex; }
.inline-flex { display: inline-flex; }
.grid { display: grid; }
.hidden { display: none; }
.flex-col { flex-direction: column; }
.flex-wrap { flex-wrap: wrap; }
.flex-1 { flex: 1 1 0%; }
.shrink-0 { flex-shrink: 0; }
.items-center { align-items: center; }
.items-start { align-items: flex-start; }
.justify-between { justify-content: space-between; }
.justify-center { justify-content: center; }
.justify-end { justify-content: flex-end; }
.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.grid-cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
.gap-1 { gap: 0.25rem; }
.gap-1\\.5 { gap: 0.375rem; }
.gap-2 { gap: 0.5rem; }
.gap-2\\.5 { gap: 0.625rem; }
.gap-3 { gap: 0.75rem; }
.gap-3\\.5 { gap: 0.875rem; }
.space-y-2\\.5 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.625rem; }
.space-y-3 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.75rem; }
.space-y-4 > :not([hidden]) ~ :not([hidden]) { margin-top: 1rem; }
.space-y-5 > :not([hidden]) ~ :not([hidden]) { margin-top: 1.25rem; }
.space-y-6 > :not([hidden]) ~ :not([hidden]) { margin-top: 1.5rem; }

@media (min-width: 640px) {
  .sm\\:inline { display: inline; }
  .sm\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sm\\:px-4 { padding-left: 1rem; padding-right: 1rem; }
  .sm\\:px-5 { padding-left: 1.25rem; padding-right: 1.25rem; }
  .sm\\:px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
  .sm\\:py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
  .sm\\:text-sm { font-size: 0.875rem; }
  .sm\\:text-base { font-size: 1rem; }
  .sm\\:text-xl { font-size: 1.25rem; }
  .sm\\:text-2xl { font-size: 1.5rem; }
  .sm\\:text-3xl { font-size: 1.875rem; }
}
@media (min-width: 768px) {
  .md\\:hidden { display: none; }
  .md\\:inline-flex { display: inline-flex; }
  .md\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
  .lg\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

.bg-\\[\\#050811\\] { background-color: #050811; }
.bg-black { background-color: #000000; }
.bg-black\\/30 { background-color: rgba(0, 0, 0, 0.3); }
.bg-black\\/40 { background-color: rgba(0, 0, 0, 0.4); }
.bg-black\\/50 { background-color: rgba(0, 0, 0, 0.5); }
.bg-black\\/60 { background-color: rgba(0, 0, 0, 0.6); }
.bg-black\\/75 { background-color: rgba(0, 0, 0, 0.75); }
.bg-black\\/80 { background-color: rgba(0, 0, 0, 0.8); }
.bg-black\\/90 { background-color: rgba(0, 0, 0, 0.9); }
.bg-slate-900 { background-color: #0f172a; }
.bg-slate-950 { background-color: #020617; }
.bg-slate-950\\/95 { background-color: rgba(2, 6, 23, 0.95); }
.bg-white { background-color: #ffffff; }
.bg-white\\/5 { background-color: rgba(255, 255, 255, 0.05); }
.bg-white\\/10 { background-color: rgba(255, 255, 255, 0.1); }
.bg-white\\/\\[0\\.03\\] { background-color: rgba(255, 255, 255, 0.03); }
.bg-white\\/\\[0\\.04\\] { background-color: rgba(255, 255, 255, 0.04); }
.bg-white\\/\\[0\\.06\\] { background-color: rgba(255, 255, 255, 0.06); }
.bg-amber-400 { background-color: #fbbf24; }
.bg-amber-500\\/15 { background-color: rgba(245, 158, 11, 0.15); }
.bg-amber-500\\/20 { background-color: rgba(245, 158, 11, 0.2); }
.bg-cyan-400 { background-color: #22d3ee; }
.bg-cyan-500\\/10 { background-color: rgba(6, 182, 212, 0.1); }
.bg-cyan-500\\/15 { background-color: rgba(6, 182, 212, 0.15); }
.bg-cyan-500\\/20 { background-color: rgba(6, 182, 212, 0.2); }
.bg-cyan-500\\/25 { background-color: rgba(6, 182, 212, 0.25); }
.bg-emerald-500 { background-color: #10b981; }
.bg-emerald-500\\/10 { background-color: rgba(16, 185, 129, 0.1); }
.bg-emerald-500\\/15 { background-color: rgba(16, 185, 129, 0.15); }
.bg-emerald-500\\/20 { background-color: rgba(16, 185, 129, 0.2); }
.bg-orange-500\\/15 { background-color: rgba(249, 115, 22, 0.15); }
.bg-gradient-to-br { background-image: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(2, 6, 23, 0.98)); }
.bg-gradient-to-r { background-image: linear-gradient(90deg, rgba(245, 158, 11, 0.25), rgba(6, 182, 212, 0.25)); }
.from-amber-400 { background-image: linear-gradient(90deg, #fbbf24, #eab308); color: #020617; }

.border { border: 1px solid rgba(255, 255, 255, 0.12); }
.border-b { border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
.border-t { border-top: 1px solid rgba(255, 255, 255, 0.1); }
.border-l { border-left: 1px solid rgba(255, 255, 255, 0.15); }
.border-white\\/10 { border-color: rgba(255, 255, 255, 0.1); }
.border-white\\/15 { border-color: rgba(255, 255, 255, 0.15); }
.border-amber-400\\/35, .border-amber-400\\/40, .border-amber-400\\/45, .border-amber-400\\/50 { border-color: rgba(251, 191, 36, 0.45); }
.border-cyan-400\\/25, .border-cyan-400\\/30, .border-cyan-400\\/35, .border-cyan-400\\/40, .border-cyan-400\\/50 { border-color: rgba(34, 211, 238, 0.4); }
.border-emerald-400\\/25, .border-emerald-400\\/30, .border-emerald-400\\/35, .border-emerald-400\\/40, .border-emerald-500\\/30 { border-color: rgba(52, 211, 153, 0.35); }

.rounded-md { border-radius: 0.375rem; }
.rounded-lg { border-radius: 0.5rem; }
.rounded-xl { border-radius: 0.75rem; }
.rounded-2xl { border-radius: 1rem; }
.rounded-full { border-radius: 9999px; }
.backdrop-blur-xl, .backdrop-blur-2xl, .backdrop-blur-md { backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
.shadow-2xl { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65); }

.text-white { color: #ffffff; }
.text-slate-950 { color: #020617; }
.text-slate-100 { color: #f1f5f9; }
.text-slate-200 { color: #e2e8f0; }
.text-slate-300 { color: #cbd5e1; }
.text-slate-400 { color: #94a3b8; }
.text-slate-500 { color: #64748b; }
.text-amber-200 { color: #fde68a; }
.text-amber-300 { color: #fcd34d; }
.text-cyan-200 { color: #a5f3fc; }
.text-cyan-300 { color: #67e8f9; }
.text-cyan-400 { color: #22d3ee; }
.text-emerald-200 { color: #a7f3d0; }
.text-emerald-300 { color: #6ee7b7; }
.text-orange-300 { color: #fdba74; }
.text-left { text-align: left; }
.text-center { text-align: center; }
.text-\\[10px\\] { font-size: 0.68rem; }
.text-\\[11px\\] { font-size: 0.72rem; }
.text-xs { font-size: 0.78rem; }
.text-sm { font-size: 0.875rem; }
.text-base { font-size: 1rem; }
.text-lg { font-size: 1.125rem; }
.text-3xl { font-size: 1.875rem; }
.font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }
.font-extrabold { font-weight: 800; }
.font-black { font-weight: 900; }
.uppercase { text-transform: uppercase; }
.tracking-wider { letter-spacing: 0.05em; }
.tracking-widest { letter-spacing: 0.1em; }
.leading-snug { line-height: 1.35; }
.leading-relaxed { line-height: 1.6; }
.truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.line-clamp-1, .line-clamp-2 { display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden; }
.line-clamp-1 { -webkit-line-clamp: 1; }
.line-clamp-2 { -webkit-line-clamp: 2; }
.transition, .transition-all { transition: all 0.2s ease; }
`;
