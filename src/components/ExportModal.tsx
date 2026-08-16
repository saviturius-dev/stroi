import React, { useState } from 'react';
import { X, Copy, Download, Check, FileText } from 'lucide-react';
import { CompleteStoryProject } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: CompleteStoryProject;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  project
}) => {
  const [copied, setCopied] = useState(false);
  const [exportFormat, setExportFormat] = useState<'markdown' | 'json'>('markdown');

  if (!isOpen) return null;

  const generateMarkdownExport = () => {
    let md = `# ${project.seed.title || 'Untitled Story'}\n\n`;
    md += `**Genre:** ${project.seed.genre}\n`;
    md += `**Premise:** ${project.seed.storyPremise}\n`;
    md += `**Central Question:** ${project.seed.centralQuestion}\n\n`;

    md += `--- \n\n## 1. Character Bibles\n\n`;
    if (!project.characters || project.characters.length === 0) {
      md += `*No character bibles generated yet.*\n\n`;
    } else {
      project.characters.forEach((c) => {
        md += `### ${c.name} (${c.role || 'Main Character'})\n`;
        if (c.surfacePersonality) md += `- **Surface Personality:** ${c.surfacePersonality}\n`;
        if (c.hiddenPersonality) md += `- **Hidden Personality:** ${c.hiddenPersonality}\n`;
        md += `- **Want:** ${c.want}\n`;
        md += `- **Need:** ${c.need}\n`;
        md += `- **Lie:** ${c.lie}\n`;
        md += `- **Truth:** ${c.truth}\n`;
        if (c.contradiction) md += `- **Contradiction:** ${c.contradiction}\n`;
        if (c.secret) md += `- **Secret:** ${c.secret}\n`;
        if (c.fear) md += `- **Fear:** ${c.fear}\n`;
        md += `\n`;
      });
    }

    if (project.world) {
      md += `--- \n\n## 2. World System\n\n`;
      md += `**World Name:** ${project.world.name}\n`;
      const powerSystemStr = typeof project.world.powerSystem === 'object'
        ? ((project.world.powerSystem as any)?.description || (project.world.powerSystem as any)?.rules || JSON.stringify(project.world.powerSystem))
        : String(project.world.powerSystem || 'N/A');
      md += `**Power System:** ${powerSystemStr}\n`;
      md += `**Geography:** ${project.world.geography}\n\n`;
    }

    if (project.scenes.length > 0) {
      md += `--- \n\n## 3. Chapter Prose\n\n`;
      project.scenes.forEach((scene) => {
        const draft = project.proseDrafts[scene.id];
        if (draft) {
          md += `${draft.content}\n\n---\n\n`;
        }
      });
    }

    return md;
  };

  const exportText =
    exportFormat === 'json'
      ? JSON.stringify(project, null, 2)
      : generateMarkdownExport();

  const handleCopy = () => {
    navigator.clipboard.writeText(exportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([exportText], {
      type: exportFormat === 'json' ? 'application/json' : 'text/markdown'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.seed.title || 'Story_Bible'}.${exportFormat === 'json' ? 'json' : 'md'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#09090B]/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#121214] border border-[#27272A] rounded-2xl max-w-3xl w-full p-6 shadow-2xl space-y-4 relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#27272A] pb-3 shrink-0">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Export Story Bible & Chapters</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-[#18181B] rounded-lg border border-transparent hover:border-[#27272A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Format selector & buttons */}
        <div className="flex items-center justify-between shrink-0 text-xs">
          <div className="flex items-center space-x-2 bg-[#09090B] p-1 rounded-lg border border-[#27272A]">
            <button
              onClick={() => setExportFormat('markdown')}
              className={`px-3 py-1 rounded font-bold uppercase text-[10px] tracking-wider ${
                exportFormat === 'markdown' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              Markdown (.md)
            </button>
            <button
              onClick={() => setExportFormat('json')}
              className={`px-3 py-1 rounded font-bold uppercase text-[10px] tracking-wider ${
                exportFormat === 'json' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              Full JSON (.json)
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1 px-3 py-1.5 bg-[#09090B] hover:bg-[#18181B] text-slate-200 rounded-lg border border-[#27272A] font-bold uppercase text-[10px] tracking-wider"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy to Clipboard'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center space-x-1 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold uppercase text-[10px] tracking-wider shadow"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download File</span>
            </button>
          </div>
        </div>

        {/* Text Preview */}
        <div className="grow overflow-hidden bg-[#09090B] border border-[#27272A] rounded-xl p-4">
          <pre className="font-mono text-xs text-slate-300 h-full overflow-y-auto whitespace-pre-wrap leading-relaxed">
            {exportText}
          </pre>
        </div>
      </div>
    </div>
  );
};
