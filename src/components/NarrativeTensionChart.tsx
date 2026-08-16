import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import {
  Activity,
  Flame,
  Zap,
  TrendingUp,
  AlertCircle,
  Eye,
  CheckCircle2,
  Clock,
  Sparkles,
  BarChart2,
  Compass,
  ArrowUpRight,
  Maximize2
} from 'lucide-react';
import { CompleteStoryProject, SceneSpec } from '../types';

import { safeText } from '../utils/safeRender';

interface NarrativeTensionChartProps {
  project: CompleteStoryProject;
  selectedSceneId?: string;
  onSelectScene?: (sceneId: string) => void;
}

export interface ChapterTensionPoint {
  sceneId: string;
  chapterNumber: number;
  sceneNumber: number;
  title: string;
  tensionPercent: number; // 0 - 100
  status: 'drafted' | 'traced' | 'planned';
  wordCount: number;
  povCharacter: string;
  location: string;
  conflict: string;
  emotionalShiftFrom: string;
  emotionalShiftTo: string;
  actName: string;
  actIndex: 1 | 2 | 3;
}

export const NarrativeTensionChart: React.FC<NarrativeTensionChartProps> = ({
  project,
  selectedSceneId,
  onSelectScene
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const [hoveredPoint, setHoveredPoint] = useState<ChapterTensionPoint | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [chartMode, setChartMode] = useState<'tension' | 'words' | 'combined'>('tension');
  const [showActBorders, setShowActBorders] = useState<boolean>(true);

  // Compute dataset of ChapterTensionPoints
  const dataPoints = useMemo<ChapterTensionPoint[]>(() => {
    const scenes = project.scenes || [];
    if (scenes.length === 0) return [];

    const totalScenes = scenes.length;

    return scenes.map((scene, idx) => {
      const beatTrace = project.beatTraces[scene.id];
      const draft = project.proseDrafts[scene.id];
      const readerSim = project.readerSimulations[scene.id];
      const emotionalCurve = project.simulationOS?.emotionalCurves?.[scene.id];

      // 1. Determine tension level (0 - 100)
      let tension = 50; // fallback default

      if (beatTrace?.memoryState?.sceneTensionPercent !== undefined) {
        tension = beatTrace.memoryState.sceneTensionPercent;
      } else if (emotionalCurve?.trajectory?.length) {
        // Estimate based on emotional trajectory keywords
        const traj = emotionalCurve.trajectory.join(' ').toLowerCase();
        if (traj.includes('climax') || traj.includes('terror') || traj.includes('death') || traj.includes('agony')) {
          tension = 90;
        } else if (traj.includes('anxiety') || traj.includes('conflict') || traj.includes('panic') || traj.includes('urgency')) {
          tension = 75;
        } else if (traj.includes('curiosity') || traj.includes('hope') || traj.includes('suspense')) {
          tension = 60;
        } else {
          tension = 40;
        }
      } else {
        // Ideal structural pacing curve model (Freytag's Pyramid / Three-Act Structure)
        const progress = (idx + 1) / totalScenes;
        if (progress <= 0.25) {
          // Act 1: Inciting incident escalation (35% -> 55%)
          tension = 35 + (progress / 0.25) * 20;
        } else if (progress <= 0.75) {
          // Act 2: Midpoint crisis & rising stakes (55% -> 85%)
          tension = 55 + ((progress - 0.25) / 0.5) * 30;
          // Add rhythmic fluctuations for breathing room
          if (idx % 2 === 1) tension -= 8;
        } else {
          // Act 3: Climax & Resolution (85% -> 98% -> 40%)
          if (progress <= 0.9) {
            tension = 85 + ((progress - 0.75) / 0.15) * 13;
          } else {
            tension = 98 - ((progress - 0.9) / 0.1) * 55;
          }
        }
      }

      // Clamp tension 10 - 100
      tension = Math.max(10, Math.min(100, Math.round(tension)));

      // 2. Determine status
      let status: 'drafted' | 'traced' | 'planned' = 'planned';
      if (draft) {
        status = 'drafted';
      } else if (beatTrace) {
        status = 'traced';
      }

      // 3. Act classification
      let actIndex: 1 | 2 | 3 = 1;
      let actName = 'Act I: Setup & Catalyst';
      const sceneProgress = idx / Math.max(1, totalScenes - 1);
      if (sceneProgress > 0.25 && sceneProgress <= 0.75) {
        actIndex = 2;
        actName = 'Act II: Rising Action & Midpoint';
      } else if (sceneProgress > 0.75) {
        actIndex = 3;
        actName = 'Act III: Climax & Resolution';
      }

      return {
        sceneId: scene.id,
        chapterNumber: scene.chapterNumber,
        sceneNumber: scene.sceneNumber,
        title: scene.title,
        tensionPercent: tension,
        status,
        wordCount: draft?.wordCount || 0,
        povCharacter: scene.povCharacter,
        location: scene.location,
        conflict: scene.conflict,
        emotionalShiftFrom: scene.emotionalShift?.from || 'Neutral',
        emotionalShiftTo: scene.emotionalShift?.to || 'Escalated',
        actName,
        actIndex
      };
    });
  }, [project.scenes, project.beatTraces, project.proseDrafts, project.simulationOS, project.readerSimulations]);

  // Derived Analytics
  const analytics = useMemo(() => {
    if (dataPoints.length === 0) return null;

    const draftedPoints = dataPoints.filter((p) => p.status === 'drafted');
    const peakPoint = [...dataPoints].sort((a, b) => b.tensionPercent - a.tensionPercent)[0];
    const avgTension = Math.round(dataPoints.reduce((acc, p) => acc + p.tensionPercent, 0) / dataPoints.length);

    // Calculate pacing velocity (average change in tension between consecutive drafted scenes)
    let velocityStr = 'Steady Pace';
    if (draftedPoints.length >= 2) {
      const latestTension = draftedPoints[draftedPoints.length - 1].tensionPercent;
      const prevTension = draftedPoints[draftedPoints.length - 2].tensionPercent;
      const delta = latestTension - prevTension;
      if (delta > 10) velocityStr = `Rapid Spike (+${delta}%)`;
      else if (delta > 0) velocityStr = `Escalating (+${delta}%)`;
      else if (delta < -10) velocityStr = `Breathing Room (-${Math.abs(delta)}%)`;
      else velocityStr = `Sustained High Tension`;
    }

    return {
      totalChapters: dataPoints.length,
      draftedChapters: draftedPoints.length,
      peakPoint,
      avgTension,
      velocityStr,
      latestDrafted: draftedPoints[draftedPoints.length - 1] || null
    };
  }, [dataPoints]);

  // Render D3 Chart
  useEffect(() => {
    if (!svgRef.current || !containerRef.current || dataPoints.length === 0) return;

    const container = containerRef.current;
    const width = container.clientWidth || 800;
    const height = 280;
    const margin = { top: 25, right: 35, bottom: 45, left: 45 };

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Clear previous SVG contents
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    svg
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .style('overflow', 'visible');

    // Group element for margins
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    // X Scale: Chapter numbers
    const xScale = d3
      .scaleLinear()
      .domain([1, Math.max(10, dataPoints[dataPoints.length - 1].chapterNumber)])
      .range([0, innerWidth]);

    // Y Scale: Tension Percentage (0 to 100%)
    const maxWords = d3.max(dataPoints, (d) => d.wordCount) || 3000;
    const yScaleTension = d3.scaleLinear().domain([0, 100]).range([innerHeight, 0]);
    const yScaleWords = d3.scaleLinear().domain([0, maxWords * 1.1]).range([innerHeight, 0]);

    const activeYScale = chartMode === 'words' ? yScaleWords : yScaleTension;

    // Gradients
    const defs = svg.append('defs');

    // Area Gradient for Tension
    const tensionGradient = defs
      .append('linearGradient')
      .attr('id', 'tension-area-gradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    tensionGradient.append('stop').attr('offset', '0%').attr('stop-color', '#818cf8').attr('stop-opacity', 0.45);
    tensionGradient.append('stop').attr('offset', '60%').attr('stop-color', '#c084fc').attr('stop-opacity', 0.15);
    tensionGradient.append('stop').attr('offset', '100%').attr('stop-color', '#6366f1').attr('stop-opacity', 0.0);

    // Glow Filter
    const filter = defs.append('filter').attr('id', 'glow').attr('x', '-20%').attr('y', '-20%').attr('width', '140%').attr('height', '140%');
    filter.append('feGaussianBlur').attr('stdDeviation', '3').attr('result', 'coloredBlur');
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Act Background Zones (Act 1, Act 2, Act 3)
    if (showActBorders && dataPoints.length > 1) {
      const act1End = xScale(Math.max(1, Math.round(dataPoints.length * 0.25)));
      const act2End = xScale(Math.max(1, Math.round(dataPoints.length * 0.75)));

      // Act I Region
      g.append('rect')
        .attr('x', 0)
        .attr('y', 0)
        .attr('width', act1End)
        .attr('height', innerHeight)
        .attr('fill', '#6366f1')
        .attr('opacity', 0.03);

      // Act II Region
      g.append('rect')
        .attr('x', act1End)
        .attr('y', 0)
        .attr('width', act2End - act1End)
        .attr('height', innerHeight)
        .attr('fill', '#a855f7')
        .attr('opacity', 0.05);

      // Act III Region
      g.append('rect')
        .attr('x', act2End)
        .attr('y', 0)
        .attr('width', innerWidth - act2End)
        .attr('height', innerHeight)
        .attr('fill', '#f43f5e')
        .attr('opacity', 0.04);

      // Act Divider Lines
      [act1End, act2End].forEach((xPos, idx) => {
        g.append('line')
          .attr('x1', xPos)
          .attr('y1', 0)
          .attr('x2', xPos)
          .attr('y2', innerHeight)
          .attr('stroke', '#3f3f46')
          .attr('stroke-dasharray', '3 3')
          .attr('stroke-width', 1);

        g.append('text')
          .attr('x', xPos + 6)
          .attr('y', 14)
          .attr('fill', '#a1a1aa')
          .attr('font-size', '9px')
          .attr('font-family', 'monospace')
          .attr('font-weight', 'bold')
          .text(idx === 0 ? 'ACT II START' : 'ACT III CLIMAX');
      });
    }

    // Grid Lines (Horizontal)
    const yTicks = chartMode === 'words' ? [0, maxWords * 0.5, maxWords] : [0, 25, 50, 75, 100];
    yTicks.forEach((tickVal) => {
      const yPos = activeYScale(tickVal);
      g.append('line')
        .attr('x1', 0)
        .attr('y1', yPos)
        .attr('x2', innerWidth)
        .attr('y2', yPos)
        .attr('stroke', '#27272a')
        .attr('stroke-dasharray', '2 2')
        .attr('stroke-width', 1);
    });

    // D3 Line Generator for Tension
    const lineGen = d3
      .line<ChapterTensionPoint>()
      .x((d) => xScale(d.chapterNumber))
      .y((d) => (chartMode === 'words' ? yScaleWords(d.wordCount) : yScaleTension(d.tensionPercent)))
      .curve(d3.curveMonotoneX);

    // D3 Area Generator
    const areaGen = d3
      .area<ChapterTensionPoint>()
      .x((d) => xScale(d.chapterNumber))
      .y0(innerHeight)
      .y1((d) => (chartMode === 'words' ? yScaleWords(d.wordCount) : yScaleTension(d.tensionPercent)))
      .curve(d3.curveMonotoneX);

    // Draw Gradient Area Under Curve
    g.append('path')
      .datum(dataPoints)
      .attr('fill', 'url(#tension-area-gradient)')
      .attr('d', areaGen);

    // Draw Line Path for Planned/Unpublished (Dashed)
    g.append('path')
      .datum(dataPoints)
      .attr('fill', 'none')
      .attr('stroke', '#4f46e5')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '4 4')
      .attr('opacity', 0.6)
      .attr('d', lineGen);

    // Draw Line Path for Drafted Chapters (Solid & Glowing)
    const draftedData = dataPoints.filter((p) => p.status === 'drafted' || p.status === 'traced');
    if (draftedData.length > 0) {
      g.append('path')
        .datum(draftedData)
        .attr('fill', 'none')
        .attr('stroke', '#818cf8')
        .attr('stroke-width', 3.2)
        .attr('filter', 'url(#glow)')
        .attr('d', lineGen);
    }

    // Interactive Points / Circles
    dataPoints.forEach((d) => {
      const cx = xScale(d.chapterNumber);
      const cy = chartMode === 'words' ? yScaleWords(d.wordCount) : yScaleTension(d.tensionPercent);
      const isSelected = selectedSceneId === d.sceneId;

      const group = g.append('g').attr('class', 'chapter-node').style('cursor', 'pointer');

      // Pulse ring for latest drafted or selected scene
      if (isSelected || (analytics?.latestDrafted && analytics.latestDrafted.sceneId === d.sceneId)) {
        group
          .append('circle')
          .attr('cx', cx)
          .attr('cy', cy)
          .attr('r', 11)
          .attr('fill', 'none')
          .attr('stroke', isSelected ? '#a855f7' : '#818cf8')
          .attr('stroke-width', 1.5)
          .attr('opacity', 0.8)
          .append('animate')
          .attr('attributeName', 'r')
          .attr('values', '8;15;8')
          .attr('dur', '2s')
          .attr('repeatCount', 'indefinite');
      }

      // Outer Node Circle
      let fillColor = '#27272a';
      let strokeColor = '#52525b';
      let radius = 5;

      if (d.status === 'drafted') {
        fillColor = d.tensionPercent >= 80 ? '#ef4444' : d.tensionPercent >= 60 ? '#f59e0b' : '#10b981';
        strokeColor = '#ffffff';
        radius = 6.5;
      } else if (d.status === 'traced') {
        fillColor = '#6366f1';
        strokeColor = '#a5b4fc';
        radius = 5.5;
      }

      if (isSelected) {
        fillColor = '#c084fc';
        strokeColor = '#ffffff';
        radius = 8;
      }

      group
        .append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', radius)
        .attr('fill', fillColor)
        .attr('stroke', strokeColor)
        .attr('stroke-width', isSelected ? 2.5 : 1.5)
        .attr('filter', d.status === 'drafted' ? 'url(#glow)' : undefined);

      // Invisible hover hit box for easier mouseover
      group
        .append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', 16)
        .attr('fill', 'transparent')
        .on('mouseenter', (event) => {
          setHoveredPoint(d);
          const [mx, my] = d3.pointer(event, container);
          setTooltipPos({ x: mx, y: my });
        })
        .on('mousemove', (event) => {
          const [mx, my] = d3.pointer(event, container);
          setTooltipPos({ x: mx, y: my });
        })
        .on('mouseleave', () => {
          setHoveredPoint(null);
          setTooltipPos(null);
        })
        .on('click', () => {
          if (onSelectScene) onSelectScene(d.sceneId);
        });
    });

    // X Axis
    const xAxis = d3
      .axisBottom(xScale)
      .ticks(Math.min(dataPoints.length, 12))
      .tickFormat((d) => `Ch. ${d}`);

    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis)
      .selectAll('text')
      .attr('fill', '#a1a1aa')
      .attr('font-size', '10px')
      .attr('font-family', 'monospace');

    // Y Axis
    const yAxis = d3
      .axisLeft(activeYScale)
      .ticks(5)
      .tickFormat((d) => (chartMode === 'words' ? `${d}w` : `${d}%`));

    g.append('g')
      .call(yAxis)
      .selectAll('text')
      .attr('fill', '#a1a1aa')
      .attr('font-size', '10px')
      .attr('font-family', 'monospace');

    // Remove domain lines for clean sleek dark aesthetic
    svg.selectAll('.domain').attr('stroke', '#3f3f46');
    svg.selectAll('.tick line').attr('stroke', '#27272a');
  }, [dataPoints, chartMode, showActBorders, selectedSceneId, onSelectScene, analytics]);

  if (dataPoints.length === 0) {
    return (
      <div className="bg-[#121214] border border-[#27272A] rounded-2xl p-8 text-center space-y-3">
        <Activity className="w-10 h-10 text-indigo-400 mx-auto" />
        <h4 className="text-sm font-bold text-white uppercase tracking-wider">No Chapter Tension Data Available</h4>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Generate story scenes in the Agent Pipeline or Prose Studio to visualize chapter tension curves and narrative pacing.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#121214] border border-[#27272A] rounded-2xl p-5 shadow-xl space-y-5 relative">
      {/* Header & Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#27272A] pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-950/80 border border-indigo-800/80 flex items-center justify-center shrink-0 shadow-sm">
            <Activity className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Narrative Pacing & Tension Curve
              </h3>
              <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800/80 font-mono font-bold">
                D3 Realtime Plot
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Tracking narrative tension velocity and structural act transitions across {dataPoints.length} chapters
            </p>
          </div>
        </div>

        {/* View Toggles */}
        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={() => setShowActBorders(!showActBorders)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
              showActBorders
                ? 'bg-purple-950/60 text-purple-300 border-purple-800'
                : 'bg-[#09090B] text-slate-400 border-[#27272A]'
            }`}
          >
            Act Bands
          </button>

          <div className="flex bg-[#09090B] p-1 rounded-lg border border-[#27272A]">
            <button
              onClick={() => setChartMode('tension')}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                chartMode === 'tension' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Tension (%)
            </button>
            <button
              onClick={() => setChartMode('words')}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                chartMode === 'words' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Word Count
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Summary Cards */}
      {analytics && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="bg-[#09090B] border border-[#27272A] p-3 rounded-xl space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Avg Tension</span>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold font-mono text-indigo-400">{analytics.avgTension}%</span>
              <span className="text-[10px] text-slate-400 font-medium">Overall Intensity</span>
            </div>
          </div>

          <div className="bg-[#09090B] border border-[#27272A] p-3 rounded-xl space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Peak Climax Chapter</span>
            <div className="flex items-center space-x-1.5 truncate">
              <Flame className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-bold text-white truncate">Ch {analytics.peakPoint.chapterNumber}: {analytics.peakPoint.title}</span>
            </div>
          </div>

          <div className="bg-[#09090B] border border-[#27272A] p-3 rounded-xl space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Pacing Rhythm</span>
            <div className="flex items-center space-x-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-bold text-emerald-300 font-mono">{analytics.velocityStr}</span>
            </div>
          </div>

          <div className="bg-[#09090B] border border-[#27272A] p-3 rounded-xl space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Generation Progress</span>
            <div className="flex items-center justify-between">
              <span className="font-bold font-mono text-white">{analytics.draftedChapters} / {analytics.totalChapters} Drafted</span>
              <span className="text-[10px] font-bold text-indigo-400 font-mono">
                {Math.round((analytics.draftedChapters / analytics.totalChapters) * 100)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* D3 Canvas Container */}
      <div ref={containerRef} className="w-full relative overflow-hidden pt-2">
        <svg ref={svgRef} className="w-full h-auto cursor-crosshair" />

        {/* Custom D3 Hover Tooltip */}
        {hoveredPoint && tooltipPos && (
          <div
            style={{
              left: `${Math.min(tooltipPos.x + 15, (containerRef.current?.clientWidth || 800) - 240)}px`,
              top: `${Math.max(10, tooltipPos.y - 80)}px`
            }}
            className="absolute z-30 w-60 bg-[#09090B]/95 border border-indigo-500/80 rounded-xl p-3 shadow-2xl backdrop-blur-md pointer-events-none text-xs space-y-2 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-[#27272A] pb-1.5">
              <span className="font-mono font-bold text-indigo-400">
                Chapter {hoveredPoint.chapterNumber} ({hoveredPoint.actName.split(':')[0]})
              </span>
              <span
                className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${
                  hoveredPoint.status === 'drafted'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    : 'bg-[#121214] text-slate-400 border border-[#27272A]'
                }`}
              >
                {hoveredPoint.status}
              </span>
            </div>

            <p className="font-bold text-white text-xs leading-snug">{hoveredPoint.title}</p>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="bg-[#121214] p-1.5 rounded border border-[#27272A]">
                <span className="text-slate-500 block font-semibold">Tension Level</span>
                <span className="font-bold text-indigo-300 font-mono">{hoveredPoint.tensionPercent}%</span>
              </div>
              <div className="bg-[#121214] p-1.5 rounded border border-[#27272A]">
                <span className="text-slate-500 block font-semibold">Word Count</span>
                <span className="font-bold text-emerald-400 font-mono">{hoveredPoint.wordCount} words</span>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 space-y-0.5 pt-1 border-t border-[#27272A]">
              <p><strong className="text-slate-300">POV:</strong> {hoveredPoint.povCharacter}</p>
              <p className="truncate"><strong className="text-slate-300">Conflict:</strong> {safeText(hoveredPoint.conflict)}</p>
              <p className="text-amber-300"><strong className="text-slate-300">Shift:</strong> {hoveredPoint.emotionalShiftFrom} → {hoveredPoint.emotionalShiftTo}</p>
            </div>
          </div>
        )}
      </div>

      {/* Legend Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-wider text-slate-400 pt-2 border-t border-[#27272A]">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            <span>Drafted Chapter</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <span>Beat Traced</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
            <span>Planned Scene</span>
          </div>
        </div>

        <div className="flex items-center space-x-1 text-slate-400 font-mono">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span>Click any point to inspect chapter prose</span>
        </div>
      </div>
    </div>
  );
};
