import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Globe, Search, Shield } from 'lucide-react';
import { api } from '../services/api';
import { EmptyState, ErrorState, LoadingState, SourceBadge } from '../components/CommonUI';

const CATEGORIES = [
  'All',
  'Communication',
  'Signalling',
  'Automation',
  'Traffic Management',
  'Asset Diagnostics',
  'Clean Propulsion',
];

export default function GlobalTechnologiesPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTech = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (category !== 'All') params.category = category;
      if (search.trim()) params.search = search.trim();
      const res = await api.getTechnologies(params);
      setItems(res.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load railway technologies.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchTech, 180);
    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <Globe className="h-4 w-4" />
            Technology Explorer
          </div>
          <h1 className="font-display text-3xl font-bold text-white mt-1">
            Global Railway Technologies
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Detailed profiles of the 7 core next-generation railway technologies from the presentation,
            including mechanisms, global &amp; Indian rollout status, patents, and publications.
          </p>
        </div>
        <SourceBadge label="Slides 2–5 & 10–12" />
      </div>

      {/* Search & Filters */}
      <div className="glass-card rounded-2xl p-4 space-y-3">
        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FRMCS, Moving-Block, GoA4, Digital Twins, Fiber Sensing, Hydrogen..."
            className="w-full rounded-xl bg-slate-950/70 border border-slate-700/80 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-cyan-400/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <LoadingState label="Querying MongoDB technology catalog..." />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchTech} />
      ) : items.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((tech) => (
            <article
              key={tech._id}
              className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-cyan-500/15 border border-cyan-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                    {tech.category}
                  </span>
                  <span className="text-[11px] text-slate-400">{tech.sourceSlide}</span>
                </div>

                <div>
                  <h2 className="font-display text-xl font-bold text-white">{tech.name}</h2>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{tech.overview}</p>
                </div>

                <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-3.5 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                    How It Works
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">{tech.howItWorks}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3">
                    <p className="font-semibold text-slate-200 mb-1.5">Core Mechanisms</p>
                    <ul className="space-y-1 text-slate-400">
                      {(tech.coreMechanisms || []).slice(0, 3).map((m, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-cyan-400 mt-0.5">•</span>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3">
                    <p className="font-semibold text-slate-200 mb-1.5">Key Advantages</p>
                    <ul className="space-y-1 text-slate-400">
                      {(tech.advantages || []).slice(0, 3).map((adv, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-blue-500/5 border border-blue-400/20 p-3">
                    <p className="font-semibold text-blue-300 mb-1">Global Implementation</p>
                    <p className="text-slate-300 leading-relaxed">{tech.globalStatus}</p>
                  </div>
                  <div className="rounded-xl bg-emerald-500/5 border border-emerald-400/20 p-3">
                    <p className="font-semibold text-emerald-300 mb-1">Indian Implementation</p>
                    <p className="text-slate-300 leading-relaxed">{tech.indianStatus}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 text-xs text-slate-300 pt-1">
                  <div className="flex items-center gap-1.5">
                    <Shield className="h-3.5 w-3.5 text-cyan-400" />
                    <span className="text-slate-400">Patents:</span>
                    <span className="font-medium text-slate-200">
                      {(tech.patents || []).map((p) => p.code).join(', ')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-blue-400" />
                    <span className="text-slate-400">Publications:</span>
                    <span className="font-medium text-slate-200">
                      {(tech.publications || []).map((p) => p.title).join('; ')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                <span className="text-xs font-medium text-cyan-300">{tech.keyMetricValue}</span>
                <Link
                  to={`/technologies/${tech.slug || tech._id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/15 border border-cyan-400/30 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition"
                >
                  Full Technology Profile <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
