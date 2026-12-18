import { useEffect, useState } from 'react';
import { AlertTriangle, BookOpen, Building2, CheckCircle2, Rocket, Shield } from 'lucide-react';
import { api } from '../services/api';
import { EmptyState, ErrorState, LoadingState, SourceBadge } from '../components/CommonUI';

const STAGES = [
  'All',
  'Early Commercial & Field Pilots',
  'Pre-Deployment Fleet Testing',
  'Simulation & Live Corridor Trials',
  'Test-Track Validation',
  'Lab & Field Testbeds',
  'Full-Scale Construction & Test Tracks',
];

export default function FutureInnovationsPage() {
  const [items, setItems] = useState([]);
  const [stage, setStage] = useState('All');
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchFuture = async () => {
    setLoading(true);
    setError('');
    try {
      const params = stage !== 'All' ? { stage } : {};
      const res = await api.getFutureInnovations(params);
      const list = res.data || [];
      setItems(list);
      if (list.length > 0 && !selectedId) {
        setSelectedId(list[0]._id);
      }
    } catch (err) {
      setError(err.message || 'Failed to load future innovations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFuture();
  }, [stage]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <Rocket className="h-4 w-4" />
            Future Scope &amp; Roadmap
          </div>
          <h1 className="font-display text-3xl font-bold text-white mt-1">
            Future Railway Technologies
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Emerging railway paradigms from Slides 6–9: Virtual Coupling, Quantum 6G &amp; LEO links,
            Onboard Edge-AI Perception, Self-Healing Multi-Agent Dispatch, Digital Automatic Coupling (DAC),
            and Maglev / Low-Vacuum Tube Rail.
          </p>
        </div>
        <SourceBadge label="Slides 6–9 (PPT 2026)" />
      </div>

      {/* Innovation Roadmap Timeline Visualization */}
      {!loading && !error && items.length > 0 && (
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">
              Horizon Readiness Roadmap (Click a milestone to highlight)
            </h2>
            <span className="text-xs text-slate-400">Interactive Roadmap</span>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-6 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500/60 via-blue-500/60 to-purple-500/60" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 relative z-10">
              {items.map((item, idx) => {
                const active = selectedId === item._id;
                return (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => setSelectedId(item._id)}
                    className={`text-left rounded-xl p-3.5 border transition ${
                      active
                        ? 'bg-cyan-500/15 border-cyan-400 shadow-lg shadow-cyan-500/15'
                        : 'bg-slate-900/90 border-slate-800 hover:border-cyan-400/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="h-6 w-6 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-[11px] font-bold text-cyan-200 flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="text-[10px] font-medium text-cyan-300">{item.sourceSlide}</span>
                    </div>
                    <p className="text-xs font-bold text-white leading-snug">{item.shortName}</p>
                    <p className="text-[11px] text-slate-400 mt-1">{item.horizonStage}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Stage Filter */}
      <div className="flex flex-wrap gap-2">
        {STAGES.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStage(st)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              stage === st
                ? 'bg-cyan-500 text-slate-950 font-semibold'
                : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-cyan-400/40'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState label="Loading future railway innovations..." />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchFuture} />
      ) : items.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-6">
          {items.map((item) => {
            const isHighlighted = selectedId === item._id;
            return (
              <article
                key={item._id}
                onClick={() => setSelectedId(item._id)}
                className={`glass-card rounded-2xl p-6 space-y-5 cursor-pointer transition ${
                  isHighlighted ? 'border-cyan-400/60 ring-1 ring-cyan-400/30' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-500/15 border border-blue-400/30 px-3 py-0.5 text-xs font-semibold text-blue-300">
                      {item.horizonStage}
                    </span>
                    {item.targetMetric && (
                      <span className="rounded-full bg-cyan-500/15 border border-cyan-400/30 px-3 py-0.5 text-xs font-semibold text-cyan-200">
                        {item.targetMetric}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-400">{item.sourceSlide}</span>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-white">{item.name}</h2>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{item.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-4 space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                      Working Mechanism
                    </p>
                    <p className="text-slate-300 leading-relaxed">{item.workingMechanism}</p>
                  </div>
                  <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-4 space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      Implementation Status &amp; Future Scope
                    </p>
                    <p className="text-slate-200 font-medium">{item.implementationStatus}</p>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.futureScope}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-2">
                    <p className="font-semibold text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4" /> Advantages
                    </p>
                    <ul className="space-y-1.5 text-slate-300">
                      {(item.advantages || []).map((a, idx) => (
                        <li key={idx}>• {a}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-2">
                    <p className="font-semibold text-cyan-300 flex items-center gap-1.5">
                      <Building2 className="h-4 w-4" /> Countries &amp; Organizations
                    </p>
                    <ul className="space-y-1.5 text-slate-300">
                      {(item.organizationsAndCountries || []).map((org, idx) => (
                        <li key={idx}>• {org}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-2">
                    <p className="font-semibold text-amber-300 flex items-center gap-1.5">
                      <AlertTriangle className="h-4 w-4" /> Key Challenges
                    </p>
                    <ul className="space-y-1.5 text-slate-300">
                      {(item.challenges || []).map((ch, idx) => (
                        <li key={idx}>• {ch}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
                  <div className="flex items-start gap-2 rounded-xl bg-slate-900/70 border border-slate-800 p-3">
                    <Shield className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-200">Patents: </span>
                      <span className="text-slate-300">{(item.patents || []).join(' | ')}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 rounded-xl bg-slate-900/70 border border-slate-800 p-3">
                    <BookOpen className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-200">Publications: </span>
                      <span className="text-slate-300">{(item.publications || []).join(' | ')}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
