import { useEffect, useState } from 'react';
import { AlertTriangle, GitBranch, Network, Pause, Play, RotateCcw, TrainFront } from 'lucide-react';
import { DemoBanner } from '../components/CommonUI';

const STATIONS = [
  { id: 'NDLS', name: 'New Delhi Hub', x: 90, y: 165, congestion: 'High' },
  { id: 'GZB', name: 'Ghaziabad Jn', x: 245, y: 165, congestion: 'Moderate' },
  { id: 'MRTS', name: 'Meerut RRTS', x: 245, y: 65, congestion: 'Optimal' },
  { id: 'TDL', name: 'Tundla Switch', x: 430, y: 165, congestion: 'High' },
  { id: 'DFC', name: 'DFC AI Bypass', x: 430, y: 275, congestion: 'Optimal' },
  { id: 'CNB', name: 'Kanpur Central', x: 640, y: 165, congestion: 'Moderate' },
  { id: 'BRC', name: 'Vadodara HSR', x: 820, y: 250, congestion: 'Optimal' },
];

const INITIAL_TRAINS = [
  {
    id: 'TR-VB1',
    name: 'Vande Bharat Express (Sim)',
    tech: 'Kavach 4.0 + AI C-DAS',
    route: ['NDLS', 'GZB', 'TDL', 'CNB'],
    altRoute: ['NDLS', 'GZB', 'DFC', 'CNB'],
    speedKmh: 160,
    progress: 0.15,
    status: 'On Time',
    delayMin: 0,
  },
  {
    id: 'TR-NB2',
    name: 'Namo Bharat RRTS (Sim)',
    tech: 'ETCS Level 2 over LTE',
    route: ['NDLS', 'GZB', 'MRTS'],
    altRoute: ['NDLS', 'GZB', 'MRTS'],
    speedKmh: 160,
    progress: 0.45,
    status: 'On Time',
    delayMin: 0,
  },
  {
    id: 'TR-DFC3',
    name: 'DFCCIL Smart Freight (Sim)',
    tech: 'OMRS + WILD + Edge-AI',
    route: ['GZB', 'DFC', 'CNB', 'BRC'],
    altRoute: ['GZB', 'DFC', 'CNB', 'BRC'],
    speedKmh: 100,
    progress: 0.62,
    status: 'C-DAS Advisory',
    delayMin: 3,
  },
];

function getStation(id) {
  return STATIONS.find((s) => s.id === id);
}

function interpolatePath(routeIds, progress) {
  const pts = routeIds.map(getStation).filter(Boolean);
  if (pts.length < 2) return { x: 0, y: 0 };
  const totalSegs = pts.length - 1;
  const scaled = Math.min(0.9999, Math.max(0, progress)) * totalSegs;
  const segIdx = Math.floor(scaled);
  const t = scaled - segIdx;
  const p1 = pts[segIdx];
  const p2 = pts[segIdx + 1];
  return {
    x: p1.x + (p2.x - p1.x) * t,
    y: p1.y + (p2.y - p1.y) * t,
  };
}

export default function DigitalTwinPage() {
  const [trains, setTrains] = useState(INITIAL_TRAINS);
  const [playing, setPlaying] = useState(true);
  const [rerouted, setRerouted] = useState(false);
  const [faultNode, setFaultNode] = useState(null);
  const [selectedTrainId, setSelectedTrainId] = useState('TR-VB1');

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setTrains((prev) =>
        prev.map((tr) => {
          const speedStep = (tr.speedKmh / 160) * 0.008 * (tr.status === 'Delayed' ? 0.55 : 1);
          const nextProg = tr.progress + speedStep;
          return {
            ...tr,
            progress: nextProg >= 1 ? 0 : nextProg,
          };
        })
      );
    }, 60);
    return () => clearInterval(interval);
  }, [playing]);

  const injectDelay = () => {
    setFaultNode('TDL');
    setTrains((prev) =>
      prev.map((tr) =>
        tr.id === 'TR-VB1'
          ? { ...tr, status: 'Delayed', delayMin: 14 }
          : tr
      )
    );
  };

  const toggleRouteSwitch = () => {
    const nextRerouted = !rerouted;
    setRerouted(nextRerouted);
    setTrains((prev) =>
      prev.map((tr) =>
        tr.id === 'TR-VB1'
          ? {
              ...tr,
              status: nextRerouted ? 'AI Rerouted (Bypass)' : faultNode ? 'Delayed' : 'On Time',
              delayMin: nextRerouted ? 2 : faultNode ? 14 : 0,
            }
          : tr
      )
    );
  };

  const resetSim = () => {
    setFaultNode(null);
    setRerouted(false);
    setTrains(INITIAL_TRAINS);
    setPlaying(true);
  };

  const selectedTrain = trains.find((t) => t.id === selectedTrainId) || trains[0];

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
          <Network className="h-4 w-4" />
          Interactive Network Simulation
        </div>
        <h1 className="font-display text-3xl font-bold text-white">
          Railway Digital Twin Visualization
        </h1>
        <DemoBanner title="Simulated Network Twin">
          Interactive virtual topology demonstrating real-time train movement, station congestion states,
          bottleneck delay injection, and AI TMS / Multi-Agent route switching via the DFC bypass.
        </DemoBanner>
      </div>

      {/* Control Bar */}
      <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/30 transition"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? 'Pause Twin' : 'Resume Twin'}
          </button>

          <button
            type="button"
            onClick={injectDelay}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/15 border border-amber-400/35 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 transition"
          >
            <AlertTriangle className="h-4 w-4" />
            Simulate Tundla Bottleneck
          </button>

          <button
            type="button"
            onClick={toggleRouteSwitch}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition ${
              rerouted
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-blue-500/15 border-blue-400/35 text-blue-200 hover:bg-blue-500/25'
            }`}
          >
            <GitBranch className="h-4 w-4" />
            {rerouted ? 'AI Bypass Active (Restore Primary)' : 'Activate AI Route Switch'}
          </button>

          <button
            type="button"
            onClick={resetSim}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Optimal
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Moderate / Advisory
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> Congested / Fault
          </span>
        </div>
      </div>

      {/* Main SVG Digital Twin Canvas + Selected Train Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 glass-card rounded-2xl p-4 sm:p-6 overflow-x-auto">
          <svg
            viewBox="0 0 900 340"
            className="w-full min-w-[640px] h-auto rounded-xl bg-[#050d1e] border border-slate-800/80"
          >
            {/* Subtle Grid */}
            <defs>
              <pattern id="twinGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(56,189,248,0.06)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="900" height="340" fill="url(#twinGrid)" />

            {/* Track Edges */}
            <g strokeWidth="4" fill="none" strokeLinecap="round">
              {/* Primary Trunk */}
              <line x1="90" y1="165" x2="245" y2="165" stroke="#1e40af" />
              <line
                x1="245"
                y1="165"
                x2="430"
                y2="165"
                stroke={faultNode === 'TDL' ? '#e11d48' : '#1e40af'}
                strokeDasharray={faultNode === 'TDL' ? '8 6' : undefined}
              />
              <line x1="430" y1="165" x2="640" y2="165" stroke="#1e40af" />

              {/* RRTS Spur */}
              <line x1="245" y1="165" x2="245" y2="65" stroke="#0891b2" />

              {/* DFC / AI Bypass Route */}
              <line
                x1="245"
                y1="165"
                x2="430"
                y2="275"
                stroke={rerouted ? '#10b981' : '#334155'}
                strokeDasharray={rerouted ? undefined : '6 6'}
              />
              <line
                x1="430"
                y1="275"
                x2="640"
                y2="165"
                stroke={rerouted ? '#10b981' : '#334155'}
                strokeDasharray={rerouted ? undefined : '6 6'}
              />

              {/* Freight Extension */}
              <line x1="640" y1="165" x2="820" y2="250" stroke="#0284c7" />
            </g>

            {/* Station Nodes */}
            {STATIONS.map((st) => {
              const isFault = faultNode === st.id;
              const nodeColor = isFault
                ? '#f43f5e'
                : st.congestion === 'High'
                  ? '#f59e0b'
                  : st.congestion === 'Moderate'
                    ? '#38bdf8'
                    : '#10b981';
              return (
                <g key={st.id} transform={`translate(${st.x}, ${st.y})`}>
                  <circle r="16" fill={nodeColor} fillOpacity="0.16" />
                  <circle r="8" fill="#0f172a" stroke={nodeColor} strokeWidth="3" />
                  <text
                    y="-22"
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {st.name}
                  </text>
                  <text
                    y="24"
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="9"
                  >
                    {isFault ? 'CONGESTION FAULT' : st.congestion}
                  </text>
                </g>
              );
            })}

            {/* Moving Trains */}
            {trains.map((tr) => {
              const activeRoute = rerouted ? tr.altRoute : tr.route;
              const pos = interpolatePath(activeRoute, tr.progress);
              const isSelected = tr.id === selectedTrainId;
              const color =
                tr.status === 'Delayed'
                  ? '#f43f5e'
                  : tr.status.includes('Rerouted')
                    ? '#10b981'
                    : '#22d3ee';
              return (
                <g
                  key={tr.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() => setSelectedTrainId(tr.id)}
                  className="cursor-pointer"
                >
                  {isSelected && <circle r="18" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="3 3" />}
                  <rect
                    x="-13"
                    y="-8"
                    width="26"
                    height="16"
                    rx="5"
                    fill="#040b18"
                    stroke={color}
                    strokeWidth="2.5"
                  />
                  <circle cx="0" cy="0" r="3" fill={color} />
                  <text
                    y="-14"
                    textAnchor="middle"
                    fill={color}
                    fontSize="10"
                    fontWeight="700"
                  >
                    {tr.id}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Train Selector & Live Twin State Panel */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-card rounded-2xl p-5 space-y-3">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Select Simulated Consist
            </h2>
            <div className="space-y-2">
              {trains.map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => setSelectedTrainId(tr.id)}
                  className={`w-full text-left rounded-xl p-3 border transition ${
                    tr.id === selectedTrainId
                      ? 'bg-cyan-500/15 border-cyan-400'
                      : 'bg-slate-900/70 border-slate-800 hover:border-cyan-400/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <TrainFront className="h-3.5 w-3.5 text-cyan-400" />
                      {tr.name}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        tr.status === 'Delayed'
                          ? 'bg-rose-500/20 text-rose-300'
                          : tr.status.includes('Rerouted')
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-cyan-500/20 text-cyan-200'
                      }`}
                    >
                      {tr.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">{tr.tech}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 space-y-3 text-xs">
            <h3 className="text-sm font-bold text-white">Selected Consist Telemetry</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
                <p className="text-slate-400">Design Speed</p>
                <p className="text-base font-bold text-cyan-300">{selectedTrain.speedKmh} km/h</p>
              </div>
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
                <p className="text-slate-400">Simulated Delay</p>
                <p className="text-base font-bold text-white">+{selectedTrain.delayMin} min</p>
              </div>
            </div>
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
              <p className="text-slate-400 mb-1">Active Path</p>
              <p className="font-mono text-cyan-200">
                {(rerouted ? selectedTrain.altRoute : selectedTrain.route).join(' → ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
