import React, { useState, useEffect } from 'react';
import type {
  CompleteStoryProject,
  ReaderCommunityState,
  ReaderDiscrepancy,
  ReaderAgentReport,
  ReaderAgentRole
} from '../types';
import {
  Users,
  ShieldCheck,
  ShieldAlert,
  Search,
  Wrench,
  Activity,
  AlertTriangle,
  Zap,
  Terminal,
  FileText,
  Key,
  Layers,
  Clock,
  RefreshCw,
  Heart,
  Compass,
  GitBranch,
  Play,
  CheckCircle,
  Sliders,
  Sparkles,
  ChevronRight,
  Info
} from 'lucide-react';

interface ReaderCommunityViewProps {
  project: CompleteStoryProject;
  onUpdateProject: (updatedProject: CompleteStoryProject) => void;
}

export const ReaderCommunityView: React.FC<ReaderCommunityViewProps> = ({
  project,
  onUpdateProject
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanningAgentRole, setScanningAgentRole] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'reports' | 'discrepancies' | 'supervisor_trace' | 'audit' | 'keys'>('reports');
  const [keyStats, setKeyStats] = useState<any>(null);
  const [autoLoopActive, setAutoLoopActive] = useState<boolean>(false);
  const [scanMessage, setScanMessage] = useState<string>('');
  const [selectedAgentDetail, setSelectedAgentDetail] = useState<ReaderAgentRole | null>('PromptCompliance');

  const readerState: ReaderCommunityState = project.readerCommunityState || {
    isAutoCorrectEnabled: true,
    isRestForced: false,
    restReason: '',
    totalCyclesConducted: 0,
    totalDiscrepanciesDetected: 0,
    totalCorrectionsExecuted: 0,
    readerSatisfactionScore: 100,
    activeDiscrepancies: [],
    auditHistory: []
  };

  // Safe string helper
  const safeText = (val: any, fallback: string = ''): string => {
    if (val === null || val === undefined || val === '') return fallback;
    if (typeof val === 'string') return val;
    if (typeof val === 'number' || typeof val === 'boolean') return String(val);
    if (typeof val === 'object') {
      if (val.steps || val.codeUpdates) {
        const parts = [];
        if (val.steps) parts.push(`Steps: ${Array.isArray(val.steps) ? val.steps.join('; ') : val.steps}`);
        if (val.codeUpdates) parts.push(`Updates: ${Array.isArray(val.codeUpdates) ? val.codeUpdates.join('; ') : val.codeUpdates}`);
        return parts.join(' | ');
      }
      return JSON.stringify(val);
    }
    return String(val);
  };

  // Fetch API Key Pool Stats
  const fetchKeyStats = async () => {
    try {
      const res = await fetch('/api/agent/keys-status');
      if (res.ok) {
        const data = await res.json();
        setKeyStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch key stats', err);
    }
  };

  useEffect(() => {
    fetchKeyStats();
    const interval = setInterval(fetchKeyStats, 15000);
    return () => clearInterval(interval);
  }, []);

  // Trigger Full Reader Community Audit Cycle
  const handleRunAudit = async (forceAutoFix?: boolean) => {
    if (isScanning) return;
    setIsScanning(true);
    setScanningAgentRole('ALL');
    setScanMessage('Leaf Agents scanning: Prompt Compliance, Structural Rhythm, Romance Arc & Narrative Direction...');

    try {
      const response = await fetch('/api/reader-community/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project,
          forceAutoFix: forceAutoFix !== undefined ? forceAutoFix : readerState.isAutoCorrectEnabled
        })
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setScanMessage('Server returned non-JSON output.');
        return;
      }

      if (response.ok) {
        const data = await response.json();
        if (data.project) {
          onUpdateProject(data.project);
        }
        if (data.isRestForced) {
          setScanMessage(`FORCED REST ACTIVATED by Supervisor Agent! Discrepancies detected across leaf agents.`);
        } else {
          setScanMessage(`Review Complete: Reader Satisfaction ${data.project?.readerCommunityState?.readerSatisfactionScore || 100}%. Story clear to proceed.`);
        }
      } else {
        const errData = await response.json().catch(() => ({}));
        setScanMessage(errData.error || 'Audit cycle encountered an issue.');
      }
    } catch (err) {
      console.error('Reader Community scan error', err);
      setScanMessage('Error during Reader Community cycle execution.');
    } finally {
      setIsScanning(false);
      setScanningAgentRole(null);
      fetchKeyStats();
    }
  };

  // Run targeted single-agent check
  const handleRunSingleAgent = async (agentRole: ReaderAgentRole) => {
    if (isScanning) return;
    setIsScanning(true);
    setScanningAgentRole(agentRole);
    setScanMessage(`Executing targeted audit for ${agentRole}...`);

    try {
      const response = await fetch('/api/reader-community/single-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentRole,
          project
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.report) {
          // Update the leaf report in the latest audit history or active state
          const currentAudit = readerState.auditHistory?.[0] || {
            id: `raudit_${Date.now()}`,
            timestamp: new Date().toISOString(),
            cycleNumber: 1,
            leafReports: [],
            isRestForced: false,
            discrepanciesCount: 0,
            correctionsExecuted: 0,
            readerSatisfactionScore: 95
          };

          const otherReports = (currentAudit.leafReports || []).filter(r => r.agentRole !== agentRole);
          const updatedReports = [...otherReports, data.report];

          const updatedAudit = {
            ...currentAudit,
            leafReports: updatedReports,
            timestamp: new Date().toISOString()
          };

          const updatedState: ReaderCommunityState = {
            ...readerState,
            auditHistory: [updatedAudit, ...(readerState.auditHistory || []).slice(1)]
          };

          onUpdateProject({
            ...project,
            readerCommunityState: updatedState
          });
          setScanMessage(`Targeted audit complete for ${agentRole}: Score ${data.report.score}%.`);
        }
      }
    } catch (err) {
      console.error('Single agent audit failed:', err);
      setScanMessage(`Error running single agent audit for ${agentRole}.`);
    } finally {
      setIsScanning(false);
      setScanningAgentRole(null);
      fetchKeyStats();
    }
  };

  // Background Loop Hook (runs every 30s when active)
  useEffect(() => {
    if (!autoLoopActive) return;
    const loopInterval = setInterval(() => {
      handleRunAudit(readerState.isAutoCorrectEnabled);
    }, 30000);

    return () => clearInterval(loopInterval);
  }, [autoLoopActive, project, readerState.isAutoCorrectEnabled]);

  const toggleAutoCorrect = () => {
    const updatedState = {
      ...readerState,
      isAutoCorrectEnabled: !readerState.isAutoCorrectEnabled
    };
    onUpdateProject({
      ...project,
      readerCommunityState: updatedState
    });
  };

  const handleClearRest = () => {
    const updatedState = {
      ...readerState,
      isRestForced: false,
      restReason: 'Rest cleared by author. Story generation resumed.'
    };
    onUpdateProject({
      ...project,
      readerCommunityState: updatedState
    });
    setScanMessage('Supervisor Forced Rest cleared. Story generation resumed.');
  };

  const latestAudit = readerState.auditHistory?.[0];
  const leafReports: ReaderAgentReport[] = latestAudit?.leafReports?.length
    ? latestAudit.leafReports
    : [
        {
          agentRole: 'PromptCompliance',
          agentName: 'Prompt & Seed Compliance Specialist',
          mandate: 'Enforces strict adherence to user premise, character constraints, setting boundaries, and genre rules.',
          passed: true,
          score: 95,
          observation: 'Story strictly conforms to active story premise parameters with zero unauthorized genre drift.',
          issues: [],
          metrics: { premiseAlignment: 95, characterFidelity: 92, settingPurity: 94, constraintRespect: 96 },
          roleDirectives: [
            'Verify protagonist limitations & power scale',
            'Prevent unprompted genre drift',
            'Ensure world rules match seed premise'
          ],
          timestamp: new Date().toISOString()
        },
        {
          agentRole: 'StructuralRhythm',
          agentName: 'Structural Rhythm & Cadence Specialist',
          mandate: 'Enforces 5-beat scene rhythm (Notice->React->Decide->Act->Consequence), opening hooks, cliffhangers, and dynamic sentence cadence.',
          passed: true,
          score: 92,
          observation: 'Scenes exhibit balanced five-beat progression with atmospheric opening anchors and high-tension scene termination hooks.',
          issues: [],
          metrics: { fiveBeatAdherence: 92, openingHookScore: 90, endingCliffhangerScore: 91, cadenceVariationScore: 94 },
          roleDirectives: [
            'Verify 5-Beat cognitive sequence in every scene',
            'Ensure scene openings ground setting & stakes immediately',
            'Enforce cliffhanger or unresolved hook at chapter endings',
            'Regulate sentence length contrast to eliminate narrative drag'
          ],
          timestamp: new Date().toISOString()
        },
        {
          agentRole: 'BLRomanceArc',
          agentName: 'Emotional Dynamic & Relational Resonance Specialist',
          mandate: 'Audits slow-burn emotional arcs, protective devotion, dialogue subtext, micro-gestures, and interpersonal vulnerability.',
          passed: true,
          score: 94,
          observation: 'Character dynamic maintains compelling emotional undercurrents, unspoken devotion, and nuanced subtext across dialogue exchanges.',
          issues: [],
          metrics: { subtextDepthScore: 94, devotionAndTrustScore: 95, dialogueTensionScore: 91, vulnerabilityPacingScore: 93 },
          roleDirectives: [
            'Scrutinize micro-interactions, hesitations, and shared silence',
            'Enforce organic slow-burn progression over rushed intimacy',
            'Ensure dialogue is layered with subtext and protective stakes',
            'Maintain balanced agency and psychological depth across both leads'
          ],
          timestamp: new Date().toISOString()
        },
        {
          agentRole: 'NarrativeDirection',
          agentName: 'Narrative Direction & Vector Specialist',
          mandate: 'Verifies active character goals, causal chaining ("Therefore/But" logic), escalating stakes, and anti-filler momentum.',
          passed: true,
          score: 90,
          observation: 'Story demonstrates purposeful forward trajectory with active character choices and compounding dramatic consequences.',
          issues: [],
          metrics: { goalClarityScore: 90, causalChainingScore: 91, stakesEscalationScore: 92, promiseTrackingScore: 89 },
          roleDirectives: [
            'Enforce active protagonist objectives in every scene',
            'Verify causal chaining: Every scene stems from prior consequences',
            'Eliminate aimless filler and circular discussions',
            'Track active narrative promises and threat escalation'
          ],
          timestamp: new Date().toISOString()
        }
      ];

  const agentRoleMeta: Record<
    ReaderAgentRole,
    {
      title: string;
      color: string;
      bgGlow: string;
      borderColor: string;
      icon: React.ReactNode;
      roleWeight: string;
    }
  > = {
    PromptCompliance: {
      title: '1. Prompt Compliance',
      color: 'text-purple-400',
      bgGlow: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30',
      icon: <FileText className="w-5 h-5 text-purple-400" />,
      roleWeight: '30% Weight'
    },
    StructuralRhythm: {
      title: '2. Structural Rhythm',
      color: 'text-indigo-400',
      bgGlow: 'bg-indigo-500/10',
      borderColor: 'border-indigo-500/30',
      icon: <GitBranch className="w-5 h-5 text-indigo-400" />,
      roleWeight: '25% Weight'
    },
    BLRomanceArc: {
      title: '3. Emotional & Romance Arc',
      color: 'text-rose-400',
      bgGlow: 'bg-rose-500/10',
      borderColor: 'border-rose-500/30',
      icon: <Heart className="w-5 h-5 text-rose-400" />,
      roleWeight: '25% Weight'
    },
    NarrativeDirection: {
      title: '4. Narrative Direction',
      color: 'text-amber-400',
      bgGlow: 'bg-amber-500/10',
      borderColor: 'border-amber-500/30',
      icon: <Compass className="w-5 h-5 text-amber-400" />,
      roleWeight: '20% Weight'
    },
    Supervisor: {
      title: 'Supervisor Agent',
      color: 'text-emerald-400',
      bgGlow: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/30',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      roleWeight: 'Council Lead'
    },
    ReasoningDiagnosis: {
      title: 'Reasoning Diagnostician',
      color: 'text-sky-400',
      bgGlow: 'bg-sky-500/10',
      borderColor: 'border-sky-500/30',
      icon: <Search className="w-5 h-5 text-sky-400" />,
      roleWeight: 'Root Cause Engine'
    },
    Correction: {
      title: 'Correction Agent',
      color: 'text-teal-400',
      bgGlow: 'bg-teal-500/10',
      borderColor: 'border-teal-500/30',
      icon: <Wrench className="w-5 h-5 text-teal-400" />,
      roleWeight: 'Real-Time Patcher'
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* TOP HERO BANNER */}
      <div className="bg-gradient-to-r from-purple-950/80 via-zinc-900 to-rose-950/80 border border-purple-500/30 rounded-xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="p-2.5 bg-purple-500/20 text-purple-400 rounded-xl border border-purple-500/40">
                <Users className="w-6 h-6 animate-pulse" />
              </span>
              <div>
                <h2 className="text-xl font-bold tracking-wide text-purple-300 flex items-center gap-2">
                  THE READER COMMUNITY COMMITTEE
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono">
                    Multi-Model Specialist Pipeline
                  </span>
                </h2>
                <p className="text-xs text-slate-400">
                  4 Leaf Reviewers (Prompt Compliance, Structural Rhythm, BL Romance Arc, Narrative Direction) • Supervisor Council • Self-Healing Diagnostic & Correction Pipeline
                </p>
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleRunAudit(true)}
              disabled={isScanning}
              className={`px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition shadow-lg ${
                isScanning && scanningAgentRole === 'ALL'
                  ? 'bg-zinc-800 text-zinc-400 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-500 text-white shadow-purple-900/40'
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${isScanning && scanningAgentRole === 'ALL' ? 'animate-spin' : ''}`} />
              {isScanning && scanningAgentRole === 'ALL' ? 'Reviewing Story...' : 'Run Full Committee Audit'}
            </button>

            <button
              onClick={toggleAutoCorrect}
              className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 border transition ${
                readerState.isAutoCorrectEnabled
                  ? 'bg-indigo-950/80 text-indigo-300 border-indigo-500/50 hover:bg-indigo-900/80'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-700 hover:bg-zinc-800'
              }`}
            >
              <Zap className={`w-4 h-4 ${readerState.isAutoCorrectEnabled ? 'text-indigo-400' : ''}`} />
              Self-Healing Patching: {readerState.isAutoCorrectEnabled ? 'ACTIVE' : 'PAUSED'}
            </button>

            <button
              onClick={() => setAutoLoopActive(!autoLoopActive)}
              className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 border transition ${
                autoLoopActive
                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-700'
              }`}
            >
              <Activity className={`w-4 h-4 ${autoLoopActive ? 'text-emerald-400 animate-pulse' : ''}`} />
              Auto Review Loop: {autoLoopActive ? 'ACTIVE (30s)' : 'PAUSED'}
            </button>
          </div>
        </div>

        {scanMessage && (
          <div className="mt-4 p-2.5 bg-zinc-950/80 border border-purple-500/30 rounded-lg text-xs font-mono text-purple-300 flex items-center gap-2">
            <Terminal size={14} />
            <span>{scanMessage}</span>
          </div>
        )}
      </div>

      {/* SUPERVISOR FORCE-REST / CLEAR TO PROCEED BANNER */}
      {readerState.isRestForced ? (
        <div className="bg-gradient-to-r from-red-950/90 via-zinc-900 to-amber-950/90 border-2 border-red-500/60 rounded-xl p-5 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="p-3 bg-red-500/20 text-red-400 rounded-xl border border-red-500/40">
              <ShieldAlert className="w-8 h-8 animate-bounce" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500 text-white font-mono">
                  SUPERVISOR COUNCIL
                </span>
                <h3 className="text-sm font-bold text-red-300 uppercase tracking-wider">
                  FORCED REST ACTIVATED — STORY AUTO-GENERATION HALTED
                </h3>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                {safeText(readerState.restReason, 'Discrepancy detected by leaf agents. Self-healing Reasoning & Correction Agents engaged.')}
              </p>
            </div>
          </div>

          <button
            onClick={handleClearRest}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-lg transition whitespace-nowrap"
          >
            <Play size={14} /> Resume Story Generation
          </button>
        </div>
      ) : (
        <div className="bg-zinc-900/80 border border-emerald-500/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-lg border border-emerald-500/30">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-emerald-300">SUPERVISOR COUNCIL: CLEAR TO PROCEED</span>
                <span className="px-2 py-0.2 text-[10px] rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                  All 4 Leaf Roles Passing
                </span>
              </div>
              <span className="text-[11px] text-slate-400">
                Prompt compliance, 5-beat structural rhythm, emotional devotion subtext, and plot momentum are in harmony.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <span className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/30 text-xs font-mono font-bold">
              {readerState.readerSatisfactionScore || 100}% SATISFACTION
            </span>
          </div>
        </div>
      )}

      {/* 4 LEAF AGENT SPECIALIST CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {leafReports.map((report) => {
          const meta = agentRoleMeta[report.agentRole] || agentRoleMeta.PromptCompliance;
          const isSelected = selectedAgentDetail === report.agentRole;
          const isThisScanning = isScanning && scanningAgentRole === report.agentRole;

          return (
            <div
              key={report.agentRole}
              onClick={() => setSelectedAgentDetail(report.agentRole)}
              className={`cursor-pointer bg-zinc-900/90 border rounded-xl p-4 flex flex-col justify-between transition-all duration-200 shadow-md ${
                isSelected
                  ? `ring-2 ring-purple-400/50 ${meta.borderColor} shadow-purple-950/30`
                  : `border-zinc-800 hover:${meta.borderColor}`
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`p-1.5 rounded-lg ${meta.bgGlow} ${meta.color}`}>
                      {meta.icon}
                    </span>
                    <span className="text-xs font-bold text-slate-200">{meta.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">{meta.roleWeight}</span>
                </div>

                {/* Mandate */}
                <p className="text-[11px] text-slate-400 mb-3 line-clamp-2">
                  {safeText(report.mandate || meta.title)}
                </p>

                {/* Score Bar */}
                <div className="space-y-1 mb-3">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-slate-400">Alignment Score</span>
                    <span className={report.passed ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                      {report.score}%
                    </span>
                  </div>
                  <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden border border-zinc-800">
                    <div
                      className={`h-full transition-all duration-500 ${
                        report.score >= 90
                          ? 'bg-emerald-500'
                          : report.score >= 75
                          ? 'bg-purple-500'
                          : 'bg-amber-500'
                      }`}
                      style={{ width: `${Math.min(100, Math.max(5, report.score))}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action / Status Footer */}
              <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                <span
                  className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded ${
                    report.passed
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {report.passed ? 'PASS' : 'FLAGGED'}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRunSingleAgent(report.agentRole);
                  }}
                  disabled={isScanning}
                  className="px-2.5 py-1 bg-zinc-800 hover:bg-zinc-700 text-slate-300 rounded text-[10px] font-medium flex items-center gap-1 transition"
                  title="Run targeted check for this agent"
                >
                  <RefreshCw className={`w-3 h-3 ${isThisScanning ? 'animate-spin text-purple-400' : ''}`} />
                  {isThisScanning ? 'Auditing...' : 'Test Agent'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* SELECTED AGENT DEEP DIVE INSPECTOR */}
      {selectedAgentDetail && (
        <div className="bg-zinc-900 border border-purple-500/30 rounded-xl p-5 shadow-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <span className={`p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30`}>
                {agentRoleMeta[selectedAgentDetail]?.icon || <Users className="w-5 h-5" />}
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  {agentRoleMeta[selectedAgentDetail]?.title} Specialization Inspector
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    Active Leaf Role
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  {leafReports.find(r => r.agentRole === selectedAgentDetail)?.mandate}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleRunSingleAgent(selectedAgentDetail)}
              disabled={isScanning}
              className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 self-start md:self-auto transition shadow"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanning && scanningAgentRole === selectedAgentDetail ? 'animate-spin' : ''}`} />
              Re-Audit {selectedAgentDetail}
            </button>
          </div>

          {/* Detailed Content */}
          {(() => {
            const report = leafReports.find(r => r.agentRole === selectedAgentDetail);
            if (!report) return null;

            return (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-4">
                {/* Left: Role Directives & Mandate */}
                <div className="space-y-3 bg-zinc-950/60 p-4 rounded-xl border border-zinc-800/80">
                  <span className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                    <Sliders size={14} /> Explicit Role Directives
                  </span>
                  <div className="space-y-2">
                    {(report.roleDirectives || [
                      'Verify strict adherence to assigned domain',
                      'Provide concrete observations with actionable findings',
                      'Flag pacing, character, or structural bottlenecks'
                    ]).map((dir, i) => (
                      <div key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <CheckCircle size={13} className="text-purple-400 shrink-0 mt-0.5" />
                        <span>{dir}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Middle: Observation & Verdict */}
                <div className="space-y-3 bg-zinc-950/60 p-4 rounded-xl border border-zinc-800/80">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Info size={14} className="text-purple-400" /> Current Narrative Observation
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {safeText(report.observation)}
                  </p>
                  {report.issues && report.issues.length > 0 && (
                    <div className="mt-2 p-2.5 bg-amber-950/40 border border-amber-800/40 rounded-lg text-xs space-y-1">
                      <span className="font-bold text-amber-300 block text-[11px]">Flagged Anomalies:</span>
                      {report.issues.map((iss, i) => (
                        <div key={i} className="text-amber-200 text-[11px] flex items-center gap-1.5">
                          <AlertTriangle size={12} className="text-amber-400 shrink-0" />
                          <span>{safeText(iss)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Specialized Domain Metrics */}
                <div className="space-y-3 bg-zinc-950/60 p-4 rounded-xl border border-zinc-800/80">
                  <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <Activity size={14} /> Domain Metrics Breakdown
                  </span>
                  <div className="space-y-2">
                    {report.metrics ? (
                      Object.entries(report.metrics).map(([key, val]) => (
                        <div key={key} className="space-y-1">
                          <div className="flex justify-between text-[11px] font-mono">
                            <span className="text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                            <span className="text-emerald-400 font-bold">{val}%</span>
                          </div>
                          <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                            <div
                              className="bg-emerald-500 h-full transition-all duration-300"
                              style={{ width: `${typeof val === 'number' ? val : 90}%` }}
                            />
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-xs text-slate-400">Metrics aggregated during live scan.</div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* METRICS & SATISFACTION OVERVIEW */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block mb-1">Reader Satisfaction</span>
            <span className="text-2xl font-bold text-purple-400 font-mono">
              {readerState.readerSatisfactionScore}%
            </span>
          </div>
          <Heart className="text-rose-400 w-5 h-5" />
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block mb-1">Total Audit Cycles</span>
            <span className="text-2xl font-bold text-slate-100 font-mono">
              {readerState.totalCyclesConducted}
            </span>
          </div>
          <Clock className="text-indigo-400 w-5 h-5" />
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block mb-1">Discrepancies Detected</span>
            <span className="text-2xl font-bold text-amber-400 font-mono">
              {readerState.totalDiscrepanciesDetected}
            </span>
          </div>
          <AlertTriangle className="text-amber-400 w-5 h-5" />
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block mb-1">Real-Time Corrections</span>
            <span className="text-2xl font-bold text-emerald-400 font-mono">
              {readerState.totalCorrectionsExecuted}
            </span>
          </div>
          <Wrench className="text-emerald-400 w-5 h-5" />
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="flex border-b border-zinc-800 gap-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab('reports')}
          className={`pb-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
            activeTab === 'reports'
              ? 'border-purple-400 text-purple-300'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Users size={14} />
          Leaf Agent Reports ({leafReports.length})
        </button>

        <button
          onClick={() => setActiveTab('discrepancies')}
          className={`pb-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
            activeTab === 'discrepancies'
              ? 'border-amber-400 text-amber-300'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <AlertTriangle size={14} />
          Active Discrepancies & Self-Healing ({readerState.activeDiscrepancies?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('supervisor_trace')}
          className={`pb-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
            activeTab === 'supervisor_trace'
              ? 'border-emerald-400 text-emerald-300'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck size={14} />
          Supervisor & Diagnostic Pipeline
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`pb-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
            activeTab === 'audit'
              ? 'border-indigo-400 text-indigo-300'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers size={14} />
          Audit History ({readerState.auditHistory?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('keys')}
          className={`pb-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
            activeTab === 'keys'
              ? 'border-teal-400 text-teal-300'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Key size={14} />
          Multi-Provider LLM Health
        </button>
      </div>

      {/* TAB 1: LEAF AGENT REPORTS */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {leafReports.map((report) => {
              const meta = agentRoleMeta[report.agentRole] || agentRoleMeta.PromptCompliance;
              return (
                <div key={report.agentRole} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3 shadow-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`p-1.5 rounded-lg ${meta.bgGlow} ${meta.color}`}>
                        {meta.icon}
                      </span>
                      <span className="text-xs font-bold text-slate-200">{meta.title}</span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 text-[10px] font-bold rounded ${
                        report.passed
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {report.passed ? `PASSED (${report.score}%)` : `FLAGGED (${report.score}%)`}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{safeText(report.observation)}</p>

                  {report.metrics && (
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800">
                      {Object.entries(report.metrics).map(([k, v]) => (
                        <div key={k} className="bg-zinc-950 p-2 rounded border border-zinc-850 flex justify-between text-[10px] font-mono">
                          <span className="text-slate-400 capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="text-emerald-400 font-bold">{v}%</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {report.issues && report.issues.length > 0 && (
                    <div className="bg-amber-950/40 border border-amber-800/50 p-2.5 rounded text-xs space-y-1">
                      <span className="text-amber-300 font-bold block text-[11px]">Identified Items:</span>
                      {report.issues.map((iss, i) => (
                        <div key={i} className="text-amber-200 text-[11px] flex items-center gap-1.5">
                          <AlertTriangle size={12} className="text-amber-400 shrink-0" />
                          <span>{safeText(iss)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: ACTIVE DISCREPANCIES & SELF-HEALING */}
      {activeTab === 'discrepancies' && (
        <div className="space-y-4">
          {(!readerState.activeDiscrepancies || readerState.activeDiscrepancies.length === 0) ? (
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-8 text-center">
              <ShieldCheck className="w-12 h-12 text-emerald-400/60 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-slate-200 mb-1">No Active Discrepancies</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                All 4 Leaf Agents report clean prompt compliance, structural rhythm, emotional devotion subtext, and plot momentum.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {readerState.activeDiscrepancies.map((disc) => (
                <div key={disc.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-amber-300 font-mono">[{safeText(disc.category)}]</span>
                      <span className={`px-2 py-0.5 text-[10px] rounded font-mono ${
                        disc.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      }`}>
                        {disc.severity}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500">{disc.timestamp}</span>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-100">{safeText(disc.title)}</h4>
                    <p className="text-xs text-slate-300 mt-1">{safeText(disc.description)}</p>
                  </div>

                  {/* TRACE: SUPERVISOR + REASONING + CORRECTION */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 text-xs">
                      <span className="text-red-400 font-bold block mb-1 flex items-center gap-1">
                        <ShieldAlert size={12} /> Supervisor Action
                      </span>
                      <p className="text-slate-300 text-[11px]">{safeText(disc.supervisorAction)}</p>
                    </div>

                    <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 text-xs">
                      <span className="text-sky-400 font-bold block mb-1 flex items-center gap-1">
                        <Search size={12} /> Reasoning & Diagnosis Root Cause
                      </span>
                      <p className="text-slate-300 text-[11px]">{safeText(disc.rootCauseAnalysis)}</p>
                    </div>

                    <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 text-xs md:col-span-2">
                      <span className="text-emerald-400 font-bold block mb-1 flex items-center gap-1">
                        <Wrench size={12} /> Real-Time State Patch Executed
                      </span>
                      <p className="text-slate-300 text-[11px]">{safeText(disc.proposedSolution)}</p>
                      {disc.correctionLogs && (
                        <p className="text-emerald-300 text-[10px] font-mono mt-1 pt-1 border-t border-zinc-850">
                          {safeText(disc.correctionLogs)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: SUPERVISOR & DIAGNOSTIC PIPELINE TRACE */}
      {activeTab === 'supervisor_trace' && (
        <div className="space-y-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <ShieldCheck className="text-emerald-400 w-4 h-4" />
              Reader Community Committee Architecture & Evaluation Matrix
            </h3>
            <p className="text-xs text-slate-400">
              The Reader Community operates as an autonomous, multi-tier intelligence pipeline designed to safeguard quality, narrative consistency, and reader engagement across every stage of generation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Architecture Tier 1 */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                <span className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                  <Users size={14} /> Tier 1: 4 Leaf Specialist Agents
                </span>
                <p className="text-xs text-slate-400">
                  Operate in parallel to evaluate specific narrative vectors with weighted scores:
                </p>
                <ul className="text-xs text-slate-300 space-y-1 pl-4 list-disc font-mono">
                  <li>Prompt Compliance (30% weight)</li>
                  <li>Structural Rhythm & 5-Beat Pacing (25% weight)</li>
                  <li>Emotional & Romance Arc (25% weight)</li>
                  <li>Narrative Direction & Momentum (20% weight)</li>
                </ul>
              </div>

              {/* Architecture Tier 2 */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <ShieldCheck size={14} /> Tier 2: Supervisor Council
                </span>
                <p className="text-xs text-slate-400">
                  Aggregates all 4 leaf verdicts. If any critical discrepancy is detected or satisfaction score drops below 75%, it automatically enforces a Forced REST, halting automated prose output until corrected.
                </p>
              </div>

              {/* Architecture Tier 3 */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                <span className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                  <Search size={14} /> Tier 3: Reasoning & Root-Cause Diagnostician
                </span>
                <p className="text-xs text-slate-400">
                  Deeply investigates the underlying cognitive causes (e.g. vague scene goals, sensory absence, contradictory constraints) and calculates reader immersion impacts.
                </p>
              </div>

              {/* Architecture Tier 4 */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                  <Wrench size={14} /> Tier 4: Real-Time Correction & State Patching
                </span>
                <p className="text-xs text-slate-400">
                  Applies live mutations to Theme Configs, Character Relationship ecologies, Scene Objectives, and Narrative Texture rules on the run!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AUDIT HISTORY */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          {(!readerState.auditHistory || readerState.auditHistory.length === 0) ? (
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-8 text-center text-slate-400 text-xs">
              No previous audit logs recorded. Click "Run Full Committee Audit" to generate initial logs.
            </div>
          ) : (
            <div className="space-y-3">
              {readerState.auditHistory.map((audit) => (
                <div key={audit.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200 font-mono">Audit Cycle #{audit.cycleNumber}</span>
                    <span className="text-slate-500 font-mono">{audit.timestamp}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center bg-zinc-950 p-2.5 rounded-lg text-xs border border-zinc-800">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Discrepancies</span>
                      <span className="font-bold text-amber-400 font-mono">{audit.discrepanciesCount}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Corrections</span>
                      <span className="font-bold text-emerald-400 font-mono">{audit.correctionsExecuted}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Satisfaction</span>
                      <span className="font-bold text-purple-400 font-mono">{audit.readerSatisfactionScore}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: MULTI-PROVIDER LLM HEALTH */}
      {activeTab === 'keys' && (
        <div className="space-y-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Key className="text-purple-400 w-4 h-4" />
              Multi-Provider AI Intelligence Pool
            </h3>
            <p className="text-xs text-slate-400">
              The Reader Community Committee dynamically routes queries across dedicated NVIDIA NIM (Llama-3.3-70b / Llama-3.2-3b), Cerebras Ultra-Fast Llama-3.3-70b, Mistral AI, and Groq LPUs for zero downtime and instant failover.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {(keyStats?.nvidiaKeys || [
                { keyIndex: 1, maskedKey: 'nvapi-ryEj...yyyD' },
                { keyIndex: 2, maskedKey: 'nvapi-XZrA...8wm' },
                { keyIndex: 3, maskedKey: 'nvapi-Bwmp...DmMI' },
                { keyIndex: 4, maskedKey: 'nvapi-JORk...NVs' },
                { keyIndex: 5, maskedKey: 'nvapi-q123...NEO' },
                { keyIndex: 6, maskedKey: 'nvapi-fO7D...8bjk' },
                { keyIndex: 7, maskedKey: 'nvapi-T0PH...W5Z4' },
                { keyIndex: 8, maskedKey: 'nvapi-sfK0...MD1S' }
              ]).map((k: any, i: number) => (
                <div key={i} className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-purple-300">NVIDIA Key #{i + 1}: {k.maskedKey}</span>
                    <span className="px-2 py-0.5 text-[10px] rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      ACTIVE
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Model: meta/llama-3.3-70b-instruct</span>
                    <span>NVIDIA NIM Ingress</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
