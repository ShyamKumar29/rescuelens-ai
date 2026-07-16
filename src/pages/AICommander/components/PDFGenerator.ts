import { jsPDF } from 'jspdf';
import type { AICommanderIncidentData } from '../types';

export const generateAndDownloadIncidentPDF = (incident: AICommanderIncidentData) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  // 1. Top Header Accent Banner
  doc.setFillColor(17, 24, 39); // #111827 Dark Charcoal
  doc.rect(0, 0, pageWidth, 36, 'F');

  // Emerald accent stripe
  doc.setFillColor(16, 185, 129); // #10B981 Emerald
  doc.rect(0, 36, pageWidth, 2.5, 'F');

  // Title in header
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('RESCUELENS AI', margin, 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(209, 213, 219); // Gray 300
  doc.text('EMERGENCY OPERATIONS INCIDENT REPORT', margin, 28);

  // Top right badge in header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(251, 191, 36); // Amber 400
  doc.text('SIMULATION MODE &bull; DEMO PDF', pageWidth - margin, 24, { align: 'right' });

  // 2. Incident Metadata Table Box
  let yPos = 52;
  doc.setFillColor(246, 247, 251); // Light background `#F6F7FB`
  doc.setDrawColor(229, 231, 235); // Border `#E5E7EB`
  doc.roundedRect(margin, yPos, contentWidth, 48, 3, 3, 'FD');

  doc.setTextColor(17, 24, 39);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('INCIDENT METADATA & TELEMETRY', margin + 6, yPos + 10);

  // Row 1
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(107, 114, 128); // Gray 500
  doc.text('Incident Type:', margin + 6, yPos + 22);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(239, 68, 68); // Red 500
  doc.text(incident.type.toUpperCase(), margin + 35, yPos + 22);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(107, 114, 128);
  doc.text('Location:', margin + 95, yPos + 22);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(17, 24, 39);
  doc.text(incident.location, margin + 118, yPos + 22);

  // Row 2
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(107, 114, 128);
  doc.text('Threat Score:', margin + 6, yPos + 32);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(239, 68, 68);
  doc.text(`${incident.threatScore} (${incident.threatLevel})`, margin + 35, yPos + 32);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(107, 114, 128);
  doc.text('AI Confidence:', margin + 95, yPos + 32);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(16, 185, 129); // Emerald
  doc.text(`${incident.confidence}% (Triangulated)`, margin + 122, yPos + 32);

  // Row 3
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(107, 114, 128);
  doc.text('Status:', margin + 6, yPos + 42);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(16, 185, 129);
  doc.text(incident.status.toUpperCase(), margin + 35, yPos + 42);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(107, 114, 128);
  doc.text('Affected Pop.:', margin + 95, yPos + 42);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(17, 24, 39);
  doc.text(`${incident.affectedPopulation.toLocaleString()} citizens`, margin + 122, yPos + 42);

  // 3. AI Situational Summary Section
  yPos += 62;
  doc.setFillColor(17, 24, 39);
  doc.rect(margin, yPos, 4, 8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(17, 24, 39);
  doc.text('AI SITUATIONAL SUMMARY', margin + 8, yPos + 6);

  yPos += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(55, 65, 81); // Gray 700

  const summaryLines = doc.splitTextToSize(incident.overviewText, contentWidth);
  doc.text(summaryLines, margin, yPos);
  yPos += summaryLines.length * 6 + 12;

  // Divider line
  doc.setDrawColor(229, 231, 235);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  yPos += 12;

  // 4. Recommended Actions Section
  doc.setFillColor(16, 185, 129);
  doc.rect(margin, yPos, 4, 8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(17, 24, 39);
  doc.text('RECOMMENDED ACTIONS & DIRECTIVES', margin + 8, yPos + 6);

  yPos += 16;
  const actions = [
    `Deploy ${incident.recommendedTeam || 'Team Alpha'} immediately to reinforce primary levee structure`,
    `Activate ${incident.nearestShelter || 'Shelter #4'} evacuation protocols and stage cots/water`,
    `Issue ${incident.type || 'Flood'} Emergency Warning across public cellular and radio networks`,
    'Close South Bridge and Route 104 low-lying intersections to private vehicular traffic',
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(31, 41, 55);

  actions.forEach((act, idx) => {
    // Checkbox / bullet circle
    doc.setFillColor(16, 185, 129);
    doc.circle(margin + 4, yPos - 1.5, 1.8, 'F');

    doc.text(`${idx + 1}. ${act}`, margin + 10, yPos);
    yPos += 10;
  });

  // 5. Weather & Satellite Snapshot Sub-Box
  if (incident.weatherSnapshot || incident.satelliteMetadata) {
    yPos += 8;
    doc.setFillColor(246, 247, 251);
    doc.setDrawColor(229, 231, 235);
    doc.roundedRect(margin, yPos, contentWidth, 34, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(17, 24, 39);
    doc.text('TELEMETRY SNAPSHOT & SATELLITE PASS', margin + 5, yPos + 9);

    doc.setFontSize(9.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(75, 85, 99);
    doc.text(`Rainfall Rate: ${incident.weatherSnapshot?.rainfallRate || '45 mm/hr'}`, margin + 5, yPos + 18);
    doc.text(`River Crest: ${incident.weatherSnapshot?.riverLevel || '7.4m (+1.2m)'}`, margin + 85, yPos + 18);
    doc.text(`Satellite Sensor: ${incident.satelliteMetadata?.satelliteId || 'GOES-R SAR #104'}`, margin + 5, yPos + 26);
    doc.text(`Pass UTC: ${incident.satelliteMetadata?.lastPassUTC || '11:42:18 UTC'}`, margin + 85, yPos + 26);
    yPos += 42;
  }

  // 6. Footer section
  const footerY = pageHeight - 24;
  doc.setDrawColor(209, 213, 219);
  doc.line(margin, footerY - 4, pageWidth - margin, footerY - 4);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(107, 114, 128);
  doc.text('Generated using RescueLens AI Command Node', margin, footerY + 4);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(217, 119, 6); // Amber 600
  doc.text('SIMULATION MODE &bull; NO REAL SYSTEMS CONTACTED', pageWidth - margin, footerY + 4, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(156, 163, 175);
  doc.text(`Report ID: ${incident.id} | Timestamp: ${new Date().toISOString()}`, margin, footerY + 10);

  // Trigger download directly on client
  doc.save(`RescueLens_AI_Report_${incident.id}_${incident.location.replace(/\s+/g, '_')}.pdf`);
};
