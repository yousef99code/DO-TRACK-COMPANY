import { jsPDF } from 'jspdf';
import { getTaskBrief } from '../data/catalog';
import type { TaskItem, Track } from '../types/dotrack';

export function downloadTaskPdf(task: TaskItem, track?: Track): string {
  const brief = getTaskBrief(task, track);
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentW = pageW - margin * 2;
  let y = 0;

  const checkPageBreak = (needed = 16) => {
    if (y + needed > pageH - 20) {
      doc.addPage();
      y = 18;
    }
  };

  const addSectionTitle = (num: string, title: string) => {
    checkPageBreak(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(67, 56, 202);
    doc.text(`${num}. ${title.toUpperCase()}`, margin, y);
    y += 2.2;
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.4);
    doc.line(margin, y, pageW - margin, y);
    y += 5.5;
  };

  // Page 1 Header Banner
  doc.setFillColor(11, 17, 32);
  doc.rect(0, 0, pageW, 50, 'F');
  doc.setFillColor(0, 240, 255);
  doc.rect(0, 48.5, pageW, 1.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(0, 240, 255);
  doc.text('DoTrack', margin, 14);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(148, 163, 184);
  doc.text('OFFICIAL ENGINEERING PROJECT SPECIFICATION', margin + 27, 14);

  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(52, 211, 153);
  doc.text(brief.docId, pageW - margin, 14, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(165, 180, 252);
  doc.text(
    `${(track?.title || task.trackId).toUpperCase()}  |  TASK ${String(task.order || 1).padStart(2, '0')} / 08`,
    margin,
    23,
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(255, 255, 255);
  const titleLines = doc.splitTextToSize(task.title, contentW);
  doc.text(titleLines, margin, 31);

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(226, 232, 240);
  doc.text(
    `Week ${task.week || 1}   |   Difficulty: ${brief.difficulty}   |   Est. Effort: ${brief.estimatedHours} Hours`,
    margin,
    43,
  );

  y = 60;

  // 01. Business Scenario
  addSectionTitle('01', 'Business Scenario & Problem Statement');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  const scenLines = doc.splitTextToSize(brief.scenario, contentW - 6);
  const scenH = scenLines.length * 5.2 + 6;
  checkPageBreak(scenH);
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y - 3, contentW, scenH, 'F');
  doc.setFillColor(79, 70, 229);
  doc.rect(margin, y - 3, 1.5, scenH, 'F');
  doc.text(scenLines, margin + 4.5, y + 2);
  y += scenH + 5;

  // 02. Official Data Source
  addSectionTitle('02', 'Official Real-World Data Source & Environment');
  checkPageBreak(18);
  doc.setFillColor(238, 242, 255);
  doc.rect(margin, y - 2, contentW, 15, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`Dataset / Platform: ${brief.dataSourceName}`, margin + 4, y + 3.5);
  doc.setFont('courier', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(67, 56, 202);
  const urlLines = doc.splitTextToSize(brief.dataSourceUrl || 'N/A', contentW - 8);
  doc.text(urlLines[0] || '', margin + 4, y + 9.5);
  y += 19;

  // 03. Key Technical Objectives
  addSectionTitle('03', 'Key Technical Objectives');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.8);
  doc.setTextColor(30, 41, 59);
  brief.objectives.forEach((obj) => {
    const lines = doc.splitTextToSize(`-  ${obj}`, contentW - 2);
    checkPageBreak(lines.length * 5 + 3);
    doc.text(lines, margin + 1, y);
    y += lines.length * 5 + 2;
  });
  y += 4;

  // 04. Step-by-Step Roadmap
  addSectionTitle('04', 'Step-by-Step Execution Roadmap');
  brief.steps.forEach((step, idx) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.6);
    const lines = doc.splitTextToSize(step, contentW - 11);
    const boxH = lines.length * 5 + 4;
    checkPageBreak(boxH + 3);
    doc.setFillColor(248, 250, 252);
    doc.rect(margin, y - 3.5, contentW, boxH, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(79, 70, 229);
    doc.text(`${idx + 1}.`, margin + 2.5, y + 1);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(15, 23, 42);
    doc.text(lines, margin + 9, y + 1);
    y += boxH + 2.5;
  });
  y += 3;

  // 05. Deliverables Checklist
  addSectionTitle('05', 'Required Deliverables Checklist');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.8);
  doc.setTextColor(15, 23, 42);
  brief.deliverables.forEach((item) => {
    const lines = doc.splitTextToSize(`[  ]   ${item}`, contentW - 2);
    checkPageBreak(lines.length * 5 + 3);
    doc.text(lines, margin + 1, y);
    y += lines.length * 5 + 2.2;
  });
  y += 4;

  // 06. Evaluation Rubric
  addSectionTitle('06', 'Company-Grade Evaluation Rubric (100%)');
  checkPageBreak(42);
  doc.setFillColor(15, 23, 42);
  doc.rect(margin, y - 3, contentW, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text('CRITERION', margin + 3, y + 2);
  doc.text('COMPANY-GRADE EXPECTATIONS', margin + 56, y + 2);
  doc.text('WEIGHT', pageW - margin - 3, y + 2, { align: 'right' });
  y += 7;

  brief.rubric.forEach((row, i) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    const critLines = doc.splitTextToSize(row.criterion, 50);
    doc.setFont('helvetica', 'normal');
    const expLines = doc.splitTextToSize(row.expectations, contentW - 72);
    const rowH = Math.max(critLines.length, expLines.length) * 4.5 + 4;
    checkPageBreak(rowH + 2);

    if (i % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y - 2, contentW, rowH, 'F');
    }
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y + rowH - 2, pageW - margin, y + rowH - 2);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(critLines, margin + 3, y + 2);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(expLines, margin + 56, y + 2);

    doc.setFont('courier', 'bold');
    doc.setTextColor(67, 56, 202);
    doc.text(`${row.weight}%`, pageW - margin - 3, y + 2, { align: 'right' });
    y += rowH;
  });
  y += 6;

  // 07. Tech Stack & Submission Guidelines
  addSectionTitle('07', 'Recommended Tech Stack & Submission Guidelines');
  checkPageBreak(22);
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  const toolsLine = doc.splitTextToSize(`Tech Stack: ${brief.tools.join('  |  ')}`, contentW);
  doc.text(toolsLine, margin, y);
  y += toolsLine.length * 5 + 3;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(71, 85, 105);
  const subGuide = doc.splitTextToSize(
    'Submission Instructions: Push your complete source code, architecture README, and verified outputs to a public GitHub repository. Submit the repository URL (and optional live demo link) inside your DoTrack Workspace for mentor review.',
    contentW,
  );
  doc.text(subGuide, margin, y);

  // Page numbers & footer
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(margin, pageH - 13, pageW - margin, pageH - 13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(`DoTrack — Real-World Engineering Projects  |  ${brief.docId}`, margin, pageH - 8);
    doc.text(`Page ${p} of ${totalPages}`, pageW - margin, pageH - 8, { align: 'right' });
  }

  const safeTrack = (track?.title || task.trackId)
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const safeTitle = task.title
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  const fileName = `DoTrack_${safeTrack}_Task-${String(task.order || 1).padStart(2, '0')}_${safeTitle}.pdf`;
  doc.save(fileName);
  return fileName;
}
