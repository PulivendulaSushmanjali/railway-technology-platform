import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Bot,
  Cpu,
  Leaf,
  Radio,
  Rocket,
  Route,
  Signal,
  Sparkles,
  TrainFront,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { api } from '../services/api';
import {
  ErrorState,
  HighSpeedTrainBackdrop,
  LoadingState,
  SourceBadge,
} from '../components/CommonUI';

const OVERVIEW_DOMAINS = [
  {
    number: '01',
    title: 'Railway Communication',
    tech: 'FRMCS (5G-R)',
    summary:
      'IP-native 5G Standalone network slicing isolates <20 ms URLLC safety control from CCTV/Wi-Fi at 500+ km/h.',
    icon: Radio,
    to: '/technologies/frmcs-5g-r',
  },
  {
    number: '02',
    title: 'Smart Signalling',
    tech: 'Moving-Block (CBTC / ETCS L3)',
    summary:
      'Replaces fixed track circuits with wireless dynamic Movement Authority braking envelopes, shrinking headways to 60–90s.',
    icon: Signal,
    to: '/technologies/moving-block-signalling',
  },
  {
    number: '03',
    title: 'Autonomous Train Operations',
    tech: 'GoA4 (Unattended)',
    summary:
      'Closed-loop ATP/ATO with LiDAR, mmWave radar, and vision sensors for ±10 cm stopping and 15–30% energy savings.',
    icon: Bot,
    to: '/technologies/goa4-unattended-train-operation',
  },
  {
    number: '04',
    title: 'AI Traffic Management',
    tech: 'AI TMS & Digital Twins',
    summary:
      'Live virtual network replicas and AI constraint solvers forecast bottlenecks hours ahead and auto-reroute junctions.',
    icon: Cpu,
    to: '/technologies/ai-traffic-management-systems',
  },
  {
    number: '05',
    title: 'Predictive Maintenance',
    tech: 'Predictive IoT & Fiber Sensing',
    summary:
      'Distributed Acoustic Sensing (DAS), WILD wheel-impact detectors, OMRS scanners, and USFD catch faults early.',
    icon: Activity,
    to: '/technologies/predictive-iot-fiber-sensing',
  },
  {
    number: '06',
    title: 'Green Railway Propulsion',
    tech: 'Hydrogen & Battery Traction',
    summary:
      'Onboard PEM hydrogen fuel cells + lithium battery regen buffers deliver zero emissions and 600–1,000 km range.',
    icon: Leaf,
    to: '/technologies/hydrogen-battery-traction',
  },
];

export default function HomePage() {
  const [overview, setOverview] = useState(null);
  const [futureList, setFutureList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [ovRes, futRes] = await Promise.all([
        api.getOverview(),
        api.getFutureInnovations(),
      ]);
      setOverview(ovRes.data);
      setFutureList(futRes.data || []);
    } catch (err) {
      setError(err.message || 'Unable to load overview data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <LoadingState label="Loading Smart Railway Platform overview..." />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  const stats = overview?.presentation?.keyStatistics || [];
  const chartData = [
    { name: 'China AI TMS HSR', km: 48000 },
    { name: 'Kavach 4.0 Rollout', km: 21794 },
    { name: 'India Track Fencing', km: 16398 },
    { name: 'Kavach Commissioned', km: 2633 },
    { name: 'Global GoA4 Metros', km: 1400 },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="relative">
        <div className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-[#07152c] via-[#040c1b] to-[#081b33] p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="rail-grid-bg absolute inset-0 opacity-70 pointer-events-none" />
          <div className="relative z-10 max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <SourceBadge label={overview?.presentation?.dateContext || 'Presentation Slides (2026)'} />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-1 text-[11px] font-medium text-blue-200">
                <Sparkles className="h-3 w-3 text-cyan-300" />
                MongoDB + Express + AI Analytics
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Next-Generation Railway Systems
            </h1>
            <p className="text-base sm:text-xl text-cyan-200/90 font-medium">
              Innovations, Global Trends, and Future Prospects
            </p>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Interactive research and analytics portal exploring 5G-R FRMCS, Moving-Block Signalling,
              GoA4 Driverless Metros, AI Traffic Management, Predictive IoT Diagnostics, Clean Hydrogen
              Propulsion, and Indian Railways modernization milestones.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/technologies"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 transition"
              >
                Explore Technologies
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/india-progress"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-100 hover:bg-cyan-500/20 transition"
              >
                <TrainFront className="h-4 w-4 text-cyan-300" />
                Indian Railway Progress
              </Link>
              <Link
                to="/future"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-400/40 hover:text-white transition"
              >
                <Rocket className="h-4 w-4 text-blue-400" />
                Future Innovations
              </Link>
            </div>
          </div>

          <div className="relative z-10 -mx-4 sm:-mx-6 mt-4">
            <HighSpeedTrainBackdrop />
          </div>
        </div>
      </section>

      {/* 6 Technology Overview Cards */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Six Core Railway Modernization Pillars
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Core technological domains covered in Slide 2 through Slide 5 of the presentation.
            </p>
          </div>
          <Link
            to="/technologies"
            className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1"
          >
            View all 7 detailed technology profiles <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {OVERVIEW_DOMAINS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.number}
                to={item.to}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="h-11 w-11 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-mono text-slate-500">DOMAIN {item.number}</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                      {item.title}
                    </p>
                    <h3 className="text-lg font-bold text-white mt-0.5">{item.tech}</h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                  Inspect architecture &amp; patents <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Presentation Statistics Section */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Verified Figures from the Presentation
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Every statistic below is preserved directly from the uploaded PPT slides with slide attribution.
            </p>
          </div>
          <SourceBadge label="Source: Next-Generation Railway Systems PPT" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((st) => (
            <div key={st.id} className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3">
              <div>
                <p className="text-2xl font-display font-bold text-cyan-300">{st.value}</p>
                <p className="text-sm font-medium text-white mt-1 leading-snug">{st.label}</p>
              </div>
              <p className="text-[11px] text-slate-400 border-t border-slate-800 pt-2">{st.source}</p>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-bold text-white">
                Global &amp; Indian Route-Kilometre Benchmarks (PPT Figures)
              </h3>
              <p className="text-xs text-slate-400">
                Comparison of route-km figures explicitly cited in Slides 2, 3, 10, and 11
              </p>
            </div>
            <SourceBadge label="Slides 2, 3, 10 & 11" />
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: 'rgba(34,211,238,0.35)',
                    borderRadius: '12px',
                    color: '#f8fafc',
                  }}
                />
                <Bar dataKey="km" name="Route Kilometres" fill="#22d3ee" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Global Innovation + Future Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-white">
              Global &amp; Indian Modernization Synergy
            </h2>
            <Route className="h-5 w-5 text-cyan-400" />
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Global railways are converging on IP-native 5G-R communications (EU MORANE-2, Germany, China),
            moving-block signalling, and hydrogen traction (Germany, Japan). Simultaneously, Indian Railways
            is scaling indigenous <strong className="text-white">Kavach 4.0</strong> across{' '}
            <strong className="text-cyan-300">21,794+ route km</strong>, operating the global-first{' '}
            <strong className="text-white">ETCS Level 2 over LTE</strong> on Namo Bharat RRTS, and
            piloting a <strong className="text-white">1,200 HP Hydrogen train</strong> on Jin–Sonipat.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/india-progress"
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/15 border border-cyan-400/30 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition"
            >
              Open India Dashboard <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/compare"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/40 transition"
            >
              Compare Legacy vs Next-Gen
            </Link>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-white">
              Future Scope Preview (Slides 6–9)
            </h2>
            <Rocket className="h-5 w-5 text-blue-400" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {futureList.slice(0, 6).map((item) => (
              <Link
                key={item._id}
                to="/future"
                className="rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 hover:border-cyan-400/35 transition"
              >
                <p className="text-xs font-semibold text-cyan-300">{item.horizonStage}</p>
                <p className="text-sm font-medium text-white truncate">{item.shortName}</p>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">{item.targetMetric}</p>
              </Link>
            ))}
          </div>
          <Link
            to="/future"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
          >
            Explore roadmap, patents &amp; technical challenges <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
