import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Edit3,
  Lock,
  MessageSquare,
  Plus,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { ErrorState, LoadingState } from '../components/CommonUI';

const TABS = [
  { id: 'technologies', label: 'Global Technologies' },
  { id: 'india', label: 'India Progress' },
  { id: 'future', label: 'Future Innovations' },
  { id: 'research', label: 'Research & Patents' },
  { id: 'feedback', label: 'User Feedback' },
];

export default function AdminDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('technologies');
  const [data, setData] = useState({
    technologies: [],
    india: [],
    future: [],
    research: [],
    feedback: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Unified form fields depending on activeTab
  const [formState, setFormState] = useState({});

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [techRes, indRes, futRes, resRes, fbRes] = await Promise.all([
        api.getTechnologies(),
        api.getIndiaProgress(),
        api.getFutureInnovations(),
        api.getResearch(),
        api.getFeedback(),
      ]);
      setData({
        technologies: techRes.data || [],
        india: indRes.data || [],
        future: futRes.data || [],
        research: resRes.data || [],
        feedback: fbRes.data || [],
      });
    } catch (err) {
      setError(err.message || 'Unable to load admin records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      loadAll();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading]);

  if (authLoading) return <LoadingState label="Checking administrator session..." />;

  if (!user) {
    return (
      <div className="glass-card rounded-3xl p-10 text-center max-w-lg mx-auto space-y-4">
        <Lock className="h-10 w-10 text-cyan-400 mx-auto" />
        <h1 className="font-display text-2xl font-bold text-white">Admin Authentication Required</h1>
        <p className="text-sm text-slate-300">
          Sign in with an administrator account to create, edit, or delete railway technology records
          and review user feedback.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  if (user.role !== 'admin') {
    return (
      <div className="glass-card rounded-3xl p-10 text-center max-w-lg mx-auto space-y-4 border border-amber-400/30">
        <ShieldCheck className="h-10 w-10 text-amber-400 mx-auto" />
        <h1 className="font-display text-2xl font-bold text-white">Role-Based Access Restricted</h1>
        <p className="text-sm text-slate-300">
          You are signed in as <strong className="text-white">{user.email}</strong> with role{' '}
          <strong className="text-amber-300">{user.role}</strong>. Administrator privileges are required.
        </p>
      </div>
    );
  }

  const openCreateModal = () => {
    setEditingItem(null);
    if (activeTab === 'technologies') {
      setFormState({
        name: '',
        shortName: '',
        category: 'Communication',
        overview: '',
        howItWorks: '',
        globalStatus: '',
        indianStatus: '',
        futurePotential: '',
        keyMetricValue: '',
        sourceSlide: 'Admin Entry',
      });
    } else if (activeTab === 'india') {
      setFormState({
        title: '',
        category: 'ATP & Signalling',
        status: '',
        summary: '',
        sourceSlide: 'Slide 10',
      });
    } else if (activeTab === 'future') {
      setFormState({
        name: '',
        shortName: '',
        horizonStage: 'Field Pilots',
        description: '',
        workingMechanism: '',
        implementationStatus: '',
        futureScope: '',
        targetMetric: '',
        sourceSlide: 'Slide 6',
      });
    } else if (activeTab === 'research') {
      setFormState({
        title: '',
        type: 'Patent',
        codeOrRef: '',
        technologySlug: 'frmcs-5g-r',
        technologyName: 'FRMCS (5G-R)',
        category: 'Global Core Technology',
        organizations: '',
        summary: '',
        sourceSlide: 'Slide 3',
      });
    }
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormState({ ...item });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const apiMap = {
        technologies: { create: api.createTechnology, update: api.updateTechnology },
        india: { create: api.createIndiaProgress, update: api.updateIndiaProgress },
        future: { create: api.createFutureInnovation, update: api.updateFutureInnovation },
        research: { create: api.createResearch, update: api.updateResearch },
      };
      const handlers = apiMap[activeTab];
      if (editingItem) {
        await handlers.update(editingItem._id, formState);
        addToast('Record updated in MongoDB.', 'success');
      } else {
        await handlers.create(formState);
        addToast('New record created in MongoDB.', 'success');
      }
      setModalOpen(false);
      loadAll();
    } catch (err) {
      addToast(err.message || 'Save failed.', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      if (activeTab === 'technologies') await api.deleteTechnology(id);
      if (activeTab === 'india') await api.deleteIndiaProgress(id);
      if (activeTab === 'future') await api.deleteFutureInnovation(id);
      if (activeTab === 'research') await api.deleteResearch(id);
      if (activeTab === 'feedback') await api.deleteFeedback(id);
      addToast('Record deleted.', 'success');
      loadAll();
    } catch (err) {
      addToast(err.message || 'Delete failed.', 'error');
    }
  };

  const toggleFeedbackStatus = async (fb) => {
    try {
      const nextStatus = fb.status === 'reviewed' ? 'new' : 'reviewed';
      await api.updateFeedbackStatus(fb._id, nextStatus);
      addToast(`Feedback marked as ${nextStatus}.`, 'success');
      loadAll();
    } catch (err) {
      addToast(err.message || 'Unable to update status.', 'error');
    }
  };

  const currentList = data[activeTab] || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <ShieldCheck className="h-4 w-4" />
            Protected Admin Portal
          </div>
          <h1 className="font-display text-3xl font-bold text-white mt-1">
            Platform Content &amp; Feedback Manager
          </h1>
        </div>
        {activeTab !== 'feedback' && (
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:from-cyan-400 hover:to-blue-500 transition"
          >
            <Plus className="h-4 w-4" />
            Add New Record
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold border transition ${
              activeTab === t.id
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-cyan-400/40'
            }`}
          >
            {t.label} ({(data[t.id] || []).length})
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState label="Loading MongoDB collections..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadAll} />
      ) : activeTab === 'feedback' ? (
        <div className="space-y-3">
          {currentList.length === 0 ? (
            <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
              No feedback submissions yet.
            </div>
          ) : (
            currentList.map((fb) => (
              <div key={fb._id} className="glass-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-cyan-400" />
                    <span className="font-semibold text-white text-sm">{fb.name}</span>
                    <span className="text-xs text-slate-400">({fb.email})</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        fb.status === 'reviewed'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {fb.status}
                    </span>
                  </div>
                  <p className="text-xs text-cyan-300">
                    {fb.topic} · Rating: {fb.rating}/5
                  </p>
                  <p className="text-sm text-slate-300">{fb.message}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleFeedbackStatus(fb)}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-200 hover:bg-emerald-500/20"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {fb.status === 'reviewed' ? 'Reopen' : 'Mark Reviewed'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(fb._id)}
                    className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                    title="Delete feedback"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-5 border-b border-slate-800">Title / Name</th>
                  <th className="py-3 px-5 border-b border-slate-800">Category / Stage</th>
                  <th className="py-3 px-5 border-b border-slate-800">Source</th>
                  <th className="py-3 px-5 border-b border-slate-800 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {currentList.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-900/40">
                    <td className="py-3.5 px-5 font-medium text-white">
                      {item.name || item.title}
                    </td>
                    <td className="py-3.5 px-5 text-xs text-cyan-300">
                      {item.category || item.horizonStage || item.type}
                    </td>
                    <td className="py-3.5 px-5 text-xs text-slate-400">{item.sourceSlide}</td>
                    <td className="py-3.5 px-5 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-xs text-cyan-200 hover:bg-cyan-500/20"
                      >
                        <Edit3 className="h-3.5 w-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-300 hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="glass-card w-full max-w-xl rounded-2xl p-6 border border-cyan-400/30 relative my-8">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="font-display text-xl font-bold text-white mb-4">
              {editingItem ? 'Edit Record' : 'Create New Record'}
            </h2>

            <form onSubmit={handleSave} className="space-y-3 text-xs">
              {activeTab === 'technologies' && (
                <>
                  <Input label="Technology Name" value={formState.name} onChange={(v) => setFormState({ ...formState, name: v })} required />
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Short Name" value={formState.shortName} onChange={(v) => setFormState({ ...formState, shortName: v })} required />
                    <Input label="Category" value={formState.category} onChange={(v) => setFormState({ ...formState, category: v })} required />
                  </div>
                  <TextArea label="Overview" value={formState.overview} onChange={(v) => setFormState({ ...formState, overview: v })} required />
                  <TextArea label="How It Works" value={formState.howItWorks} onChange={(v) => setFormState({ ...formState, howItWorks: v })} required />
                  <Input label="Global Status" value={formState.globalStatus} onChange={(v) => setFormState({ ...formState, globalStatus: v })} required />
                  <Input label="Indian Status" value={formState.indianStatus} onChange={(v) => setFormState({ ...formState, indianStatus: v })} required />
                  <Input label="Future Potential" value={formState.futurePotential} onChange={(v) => setFormState({ ...formState, futurePotential: v })} required />
                </>
              )}

              {activeTab === 'india' && (
                <>
                  <Input label="Initiative Title" value={formState.title} onChange={(v) => setFormState({ ...formState, title: v })} required />
                  <div className="grid grid-cols-2 gap-3">
                    <Select
                      label="Category"
                      value={formState.category}
                      onChange={(v) => setFormState({ ...formState, category: v })}
                      options={[
                        'ATP & Signalling',
                        'High-Speed & RRTS',
                        'Driverless Metro',
                        'Digital Backbone & Maintenance',
                        'Clean Propulsion',
                        'Strategic Opportunity',
                      ]}
                    />
                    <Input label="Status" value={formState.status} onChange={(v) => setFormState({ ...formState, status: v })} required />
                  </div>
                  <TextArea label="Summary" value={formState.summary} onChange={(v) => setFormState({ ...formState, summary: v })} required />
                  <Input label="Source Slide" value={formState.sourceSlide} onChange={(v) => setFormState({ ...formState, sourceSlide: v })} required />
                </>
              )}

              {activeTab === 'future' && (
                <>
                  <Input label="Innovation Name" value={formState.name} onChange={(v) => setFormState({ ...formState, name: v })} required />
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Short Name" value={formState.shortName} onChange={(v) => setFormState({ ...formState, shortName: v })} required />
                    <Input label="Horizon Stage" value={formState.horizonStage} onChange={(v) => setFormState({ ...formState, horizonStage: v })} required />
                  </div>
                  <TextArea label="Description" value={formState.description} onChange={(v) => setFormState({ ...formState, description: v })} required />
                  <TextArea label="Working Mechanism" value={formState.workingMechanism} onChange={(v) => setFormState({ ...formState, workingMechanism: v })} required />
                  <Input label="Implementation Status" value={formState.implementationStatus} onChange={(v) => setFormState({ ...formState, implementationStatus: v })} required />
                  <Input label="Future Scope" value={formState.futureScope} onChange={(v) => setFormState({ ...formState, futureScope: v })} required />
                  <Input label="Source Slide" value={formState.sourceSlide} onChange={(v) => setFormState({ ...formState, sourceSlide: v })} required />
                </>
              )}

              {activeTab === 'research' && (
                <>
                  <Input label="Title" value={formState.title} onChange={(v) => setFormState({ ...formState, title: v })} required />
                  <div className="grid grid-cols-2 gap-3">
                    <Select
                      label="Type"
                      value={formState.type}
                      onChange={(v) => setFormState({ ...formState, type: v })}
                      options={['Patent', 'Publication', 'Report']}
                    />
                    <Input label="Patent / Reference Code" value={formState.codeOrRef} onChange={(v) => setFormState({ ...formState, codeOrRef: v })} required />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Technology Name" value={formState.technologyName} onChange={(v) => setFormState({ ...formState, technologyName: v })} required />
                    <Select
                      label="Category"
                      value={formState.category}
                      onChange={(v) => setFormState({ ...formState, category: v })}
                      options={['Global Core Technology', 'Future Innovation', 'Indian Railways']}
                    />
                  </div>
                  <Input label="Organizations" value={formState.organizations} onChange={(v) => setFormState({ ...formState, organizations: v })} />
                  <TextArea label="Summary" value={formState.summary} onChange={(v) => setFormState({ ...formState, summary: v })} required />
                  <Input label="Source Slide" value={formState.sourceSlide} onChange={(v) => setFormState({ ...formState, sourceSlide: v })} required />
                </>
              )}

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-slate-700 px-4 py-2 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 font-semibold text-white"
                >
                  Save to MongoDB
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Input({ label, value, onChange, required = false }) {
  return (
    <div>
      <label className="block text-slate-300 mb-1">{label}</label>
      <input
        type="text"
        required={required}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg bg-slate-950/80 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
      />
    </div>
  );
}

function TextArea({ label, value, onChange, required = false }) {
  return (
    <div>
      <label className="block text-slate-300 mb-1">{label}</label>
      <textarea
        rows={2}
        required={required}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg bg-slate-950/80 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-slate-300 mb-1">{label}</label>
      <select
        value={value || options[0]}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg bg-slate-950/80 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
