"use client"

import { FileText } from "lucide-react"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

import type { SimulationResult, SimulationInput } from "@/lib/types"
import { Button } from "@/components/ui/button"

interface ResultActionsProps {
  result: SimulationResult;
  simulationInput: SimulationInput;
}

export default function ResultActions({ result, simulationInput }: ResultActionsProps) {
  const generatePdf = () => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.setTextColor(40);
    doc.text(`${result.algorithm} Simulation Results`, 14, 22);
    
    // Timestamp
    doc.setFontSize(11);
    doc.setTextColor(100);
    const date = new Date().toLocaleString();
    doc.text(`Generated on: ${date}`, 14, 28);

    // Summary Metrics Table
    autoTable(doc, {
        startY: 35,
        head: [['Metric', 'Value']],
        body: [
            ['Algorithm', result.algorithm],
            ['Total Head Movement', `${result.totalMovement} tracks`],
            ['Average Seek Time', `${result.avgSeekTime} tracks/request`],
            ['Total Seek Time', `${result.totalSeekTime} ms`],
            ['Time Complexity', result.timeComplexity],
        ],
        theme: 'grid',
        headStyles: { fillColor: [51, 51, 51] }
    });

    // Seek Sequence Table
    autoTable(doc, {
        head: [['Seek Sequence']],
        body: [[result.seekSequence.join(' -> ')]],
        theme: 'grid',
        headStyles: { fillColor: [51, 51, 51] }
    });

    // Get the ending Y position from the last table to start the graph
    const finalY = (doc as any).lastAutoTable.finalY || 100;
    
    // Check if there is enough space for the graph, otherwise add a page
    let chartStartY = finalY + 15;
    if (chartStartY > 200) {
      doc.addPage();
      chartStartY = 20;
    }

    // Graph Title
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Head Movement Visualization", 14, chartStartY);

    // Chart Dimensions
    const chartX = 25;
    const chartY = chartStartY + 10;
    const chartWidth = 160;
    const chartHeight = 60;
    const margin = 5;

    // Draw Chart Bounding Box & Grid Lines
    doc.setDrawColor(220);
    doc.setLineWidth(0.1);
    doc.rect(chartX, chartY, chartWidth, chartHeight);
    
    // Draw Horizontal Grid lines (Tracks)
    for (let i = 1; i < 5; i++) {
      const y = chartY + (i * chartHeight / 5);
      doc.line(chartX, y, chartX + chartWidth, y);
    }

    // Axes Labels
    doc.setFontSize(8);
    doc.setTextColor(100);
    doc.text("Track Number", chartX - 12, chartY + chartHeight / 2, { angle: 90 });
    doc.text("Order of Execution", chartX + chartWidth / 2 - 10, chartY + chartHeight + 8);

    // Data Point Plotting
    const points = result.seekSequence;
    const totalTracks = simulationInput.totalTracks;
    const stepSize = chartWidth / (points.length - 1 || 1);

    doc.setDrawColor(30, 58, 138); // Primary theme color (approx)
    doc.setLineWidth(0.5);

    points.forEach((track, index) => {
      // Calculate coordinates
      // Y is inverted in PDF (0 is top), so we map track 0 to bottom of chart
      const px = chartX + (index * stepSize);
      const py = (chartY + chartHeight) - (track / totalTracks * chartHeight);

      // Draw point
      doc.setFillColor(30, 58, 138);
      doc.circle(px, py, 0.8, 'FD');

      // Draw line to next point
      if (index < points.length - 1) {
        const nextTrack = points[index + 1];
        const npx = chartX + ((index + 1) * stepSize);
        const npy = (chartY + chartHeight) - (nextTrack / totalTracks * chartHeight);
        doc.line(px, py, npx, npy);
      }

      // Add small text labels for track numbers at peaks/valleys or periodically
      if (points.length < 20 || index % 2 === 0) {
        doc.setFontSize(6);
        doc.text(track.toString(), px, py - 2, { align: 'center' });
      }
    });

    // Save PDF
    doc.save(`${result.algorithm}_report_${Date.now()}.pdf`);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mt-6">
      <Button variant="outline" onClick={generatePdf}>
        <FileText className="mr-2 h-4 w-4" />
        Download Detailed Report (PDF)
      </Button>
    </div>
  )
}
