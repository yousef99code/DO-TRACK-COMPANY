import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { getTaskBrief } from '../data/catalog';
import type { TaskItem, Track } from '../types/dotrack';
import { isValidHttpUrl } from '../utils/validation';

interface PdfViewerModalProps {
  task: TaskItem | null;
  track?: Track;
  onClose: () => void;
  onDownload: (task: TaskItem) => void;
}

export function PdfViewerModal({ task, track, onClose, onDownload }: PdfViewerModalProps) {
  if (!task) return null;

  const brief = getTaskBrief(task, track);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-viewer-title"
      className="fixed inset-0 z-50 bg-[#03050B]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden"
    >
      <div className="surface-card rounded-2xl max-w-4xl w-full h-[90vh] max-h-[90vh] flex flex-col border-white/15 overflow-hidden">
        {/* Header Bar */}
        <div className="px-5 py-4 bg-[#05070D] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-mono text-cyan-400">{brief.docId}</p>
              <h2
                id="pdf-viewer-title"
                className="text-sm font-bold text-white truncate max-w-[200px] sm:max-w-md"
              >
                {task.title}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {brief.customPdfUrl && isValidHttpUrl(brief.customPdfUrl) && (
              <a
                href={brief.customPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/35 text-indigo-200 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Attached PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => onDownload(task)}
              className="btn-primary px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Download .PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close brief viewer"
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Document Preview */}
        <div className="flex-1 min-h-0 p-4 sm:p-8 overflow-y-auto bg-[#05070D]/80">
          <div className="bg-slate-50 text-slate-900 rounded-xl shadow-2xl overflow-hidden max-w-3xl mx-auto border border-slate-200">
            <div className="bg-[#0B1120] text-white p-6 sm:p-8 border-b-2 border-cyan-400">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="text-xs font-mono text-slate-400">
                  <span className="font-display font-extrabold text-base text-cyan-400 mr-2">
                    DoTrack
                  </span>
                  Official Engineering Project Brief
                </p>
                <span className="text-xs font-mono font-bold text-emerald-400">{brief.docId}</span>
              </div>
              <p className="text-xs font-mono text-indigo-300 mb-1">
                {track?.title || task.trackId} · Task {String(task.order || 1).padStart(2, '0')}
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-3">
                {task.title}
              </h3>
              <p className="text-xs font-mono text-slate-300 tabular-nums">
                Week {task.week || 1} · {brief.difficulty} · Est. {brief.estimatedHours} Hours
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-6 text-sm leading-relaxed">
              <section>
                <h4 className="text-xs font-mono font-bold text-indigo-700 mb-2">
                  01. Business Scenario & Problem Statement
                </h4>
                <p className="text-slate-700 bg-slate-100 border border-slate-200 p-4 rounded-xl">
                  {brief.scenario}
                </p>
              </section>

              <section>
                <h4 className="text-xs font-mono font-bold text-indigo-700 mb-2">
                  02. Official Real-World Data Source
                </h4>
                <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-slate-900">{brief.dataSourceName}</p>
                    <a
                      href={brief.dataSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-indigo-700 hover:underline break-all"
                    >
                      {brief.dataSourceUrl}
                    </a>
                  </div>
                  <a
                    href={brief.dataSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
                  >
                    Open Source
                  </a>
                </div>
              </section>

              <section>
                <h4 className="text-xs font-mono font-bold text-indigo-700 mb-2">
                  03. Key Technical Objectives
                </h4>
                <ul className="space-y-2 list-disc pl-5 text-slate-700">
                  {brief.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="text-xs font-mono font-bold text-indigo-700 mb-2">
                  04. Step-by-Step Execution Roadmap
                </h4>
                <ol className="space-y-2.5">
                  {brief.steps.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-100 border border-slate-200"
                    >
                      <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="text-slate-800">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h4 className="text-xs font-mono font-bold text-indigo-700 mb-2">
                  05. Required Deliverables Checklist
                </h4>
                <ul className="space-y-2">
                  {brief.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-slate-800 font-medium">
                      <span className="font-mono text-indigo-600 font-bold">[ ]</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="text-xs font-mono font-bold text-indigo-700 mb-2">
                  06. Company-Grade Evaluation Rubric (100%)
                </h4>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-white font-mono">
                      <tr>
                        <th className="p-3">Criterion</th>
                        <th className="p-3">Expectations</th>
                        <th className="p-3 text-right">Weight</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {brief.rubric.map((row, idx) => (
                        <tr key={idx} className="bg-white">
                          <td className="p-3 font-bold text-slate-900">{row.criterion}</td>
                          <td className="p-3 text-slate-600">{row.expectations}</td>
                          <td className="p-3 text-right font-mono font-bold text-indigo-700 tabular-nums">
                            {row.weight}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="pt-4 border-t border-slate-200">
                <h4 className="text-xs font-mono font-bold text-indigo-700 mb-2">
                  07. Recommended Tech Stack & Submission
                </h4>
                <p className="text-xs font-mono font-semibold text-slate-800 mb-2">
                  {brief.tools.join(' · ')}
                </p>
                <p className="text-xs text-slate-600">
                  Push your complete source code, architecture README, and verified outputs to a
                  public GitHub repository, then submit the URL inside your DoTrack Workspace.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
