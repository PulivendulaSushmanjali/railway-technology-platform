import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, CheckCircle2, Cpu, Globe, Rocket, Shield, TrainFront } from 'lucide-react';
import { api } from '../services/api';
import { ErrorState, LoadingState, SourceBadge } from '../components/CommonUI';

export default function TechnologyDetailPage() {
  const { id } = useParams();
  const [tech, setTech] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTech = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getTechnology(id);
      setTech(res.data);
    } catch (err) {
      setError(err.message || 'Technology record not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTech();
  }, [id]);

  if (loading) return <LoadingState label="Loading technology dossier..." />;
  if (error || !tech) return <ErrorState message={error} onRetry={loadTech} />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/technologies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Global Railway Technologies
        </Link>
        <SourceBadge label={tech.sourceSlide} />
      </div>

      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <span className="inline-block rounded-full bg-cyan-500/15 border border-cyan-400/30 px-3 py-1 text-xs font-semibold text-cyan-300">
            {tech.category}
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-white">{tech.name}</h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{tech.overview}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-slate-950/60 border border-slate-800 p-5 space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 text-sm font-semibold">
              <Cpu className="h-4 w-4" />
              How It Works
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{tech.howItWorks}</p>
          </div>

          <div className="rounded-2xl bg-slate-950/60 border border-slate-800 p-5 space-y-2">
            <div className="flex items-center gap-2 text-blue-300 text-sm font-semibold">
              <Rocket className="h-4 w-4" />
              Future Potential
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{tech.futurePotential}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
            <h2 className="font-semibold text-white mb-3">Core Mechanisms</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              {(tech.coreMechanisms || []).map((m, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
            <h2 className="font-semibold text-white mb-3">Operational Advantages</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              {(tech.advantages || []).map((adv, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-blue-400/25 bg-blue-500/5 p-5 space-y-2">
            <div className="flex items-center gap-2 text-blue-300 font-semibold text-sm">
              <Globe className="h-4 w-4" />
              Global Implementation Status
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{tech.globalStatus}</p>
          </div>

          <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/5 p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm">
              <TrainFront className="h-4 w-4" />
              Indian Implementation Status
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{tech.indianStatus}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5 space-y-3">
            <div className="flex items-center gap-2 text-cyan-300 font-semibold text-sm">
              <Shield className="h-4 w-4" />
              Related Patents (Cited in PPT)
            </div>
            <div className="space-y-2">
              {(tech.patents || []).map((p, idx) => (
                <div key={idx} className="rounded-xl bg-slate-900/90 border border-slate-800 px-3.5 py-2.5">
                  <p className="text-sm font-semibold text-white">{p.code}</p>
                  <p className="text-xs text-slate-400">{p.holderOrFocus}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5 space-y-3">
            <div className="flex items-center gap-2 text-blue-300 font-semibold text-sm">
              <BookOpen className="h-4 w-4" />
              Research Publications &amp; Reports (Cited in PPT)
            </div>
            <div className="space-y-2">
              {(tech.publications || []).map((pub, idx) => (
                <div key={idx} className="rounded-xl bg-slate-900/90 border border-slate-800 px-3.5 py-2.5">
                  <p className="text-sm font-semibold text-white">{pub.title}</p>
                  <p className="text-xs text-slate-400">{pub.venueOrYear}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
