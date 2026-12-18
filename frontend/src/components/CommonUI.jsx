import { AlertCircle, Database, Info, Loader2, RefreshCw } from 'lucide-react';

export function LoadingState({ label = 'Loading railway intelligence...' }) {
  return (
    <div className="glass-card rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-3">
      <Loader2 className="h-8 w-8 text-cyan-400 animate-spin" />
      <p className="text-sm text-slate-300">{label}</p>
    </div>
  );
}

export function ErrorState({ message = 'Failed to load data.', onRetry }) {
  return (
    <div className="glass-card rounded-2xl p-8 border border-rose-500/30 flex flex-col items-center text-center gap-4">
      <div className="h-11 w-11 rounded-full bg-rose-500/15 flex items-center justify-center text-rose-400">
        <AlertCircle className="h-6 w-6" />
      </div>
      <div>
        <h3 className="text-base font-semibold text-white">Data Unavailable</h3>
        <p className="text-sm text-slate-300 mt-1 max-w-md">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-500/20 border border-cyan-400/40 px-4 py-2 text-sm font-medium text-cyan-200 hover:bg-cyan-500/30 transition"
        >
          <RefreshCw className="h-4 w-4" />
          Retry Request
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'No matching records', description = 'Try clearing your search or filter criteria.' }) {
  return (
    <div className="glass-card rounded-2xl p-10 flex flex-col items-center text-center gap-3">
      <Database className="h-8 w-8 text-slate-400" />
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="text-sm text-slate-400 max-w-md">{description}</p>
    </div>
  );
}

export function SourceBadge({ label }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-200">
      <Info className="h-3 w-3 text-cyan-400" />
      {label}
    </span>
  );
}

export function DemoBanner({ title = 'Simulated Demonstration Mode', children }) {
  return (
    <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-100 flex items-start gap-3">
      <AlertCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-amber-300">{title}: </span>
        <span className="text-amber-100/90">{children}</span>
      </div>
    </div>
  );
}

export function HighSpeedTrainBackdrop() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#07152c] via-[#040c1b] to-[#081b33] p-6 sm:p-10 lg:p-12 shadow-2xl">
      <div className="rail-grid-bg absolute inset-0 opacity-70 pointer-events-none" />
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />

      {/* Animated high-speed train silhouette SVG running along bottom rail track */}
      <svg
        viewBox="0 0 1200 180"
        className="w-full h-24 sm:h-32 mt-6 opacity-90 pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="railGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="trainBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="60%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>

        {/* Track rails & sleepers */}
        <line x1="0" y1="145" x2="1200" y2="145" stroke="url(#railGlow)" strokeWidth="3" />
        <line x1="0" y1="154" x2="1200" y2="154" stroke="#1e293b" strokeWidth="2" />
        {Array.from({ length: 30 }).map((_, i) => (
          <line
            key={i}
            x1={i * 42}
            y1="145"
            x2={i * 42 - 8}
            y2="160"
            stroke="#334155"
            strokeWidth="2"
          />
        ))}

        {/* Moving aerodynamic train */}
        <g className="animate-train-glide">
          <rect x="40" y="96" width="140" height="42" rx="6" fill="url(#trainBody)" stroke="#38bdf8" strokeOpacity="0.5" />
          <rect x="188" y="96" width="140" height="42" rx="6" fill="url(#trainBody)" stroke="#38bdf8" strokeOpacity="0.5" />
          <path
            d="M336 96 L430 96 Q470 98 490 124 Q495 138 475 138 L336 138 Z"
            fill="url(#trainBody)"
            stroke="#22d3ee"
            strokeWidth="1.5"
          />
          {/* Speed light trails */}
          <line x1="-120" y1="116" x2="36" y2="116" stroke="#22d3ee" strokeWidth="2" strokeOpacity="0.6" />
          <line x1="-70" y1="128" x2="36" y2="128" stroke="#3b82f6" strokeWidth="1.5" strokeOpacity="0.45" />
          {/* Windows */}
          <rect x="56" y="106" width="108" height="11" rx="3" fill="#38bdf8" fillOpacity="0.45" />
          <rect x="204" y="106" width="108" height="11" rx="3" fill="#38bdf8" fillOpacity="0.45" />
          <path d="M350 106 L445 106 L464 118 L350 118 Z" fill="#67e8f9" fillOpacity="0.7" />
          {/* Headlight cone */}
          <polygon points="488,124 585,112 585,142" fill="#22d3ee" fillOpacity="0.18" />
          {/* Signal waves */}
          <path d="M415 84 Q425 72 435 84" fill="none" stroke="#22d3ee" strokeWidth="2" className="animate-pulse-track" />
          <path d="M408 76 Q425 58 442 76" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.6" className="animate-pulse-track" />
        </g>
      </svg>
    </div>
  );
}
