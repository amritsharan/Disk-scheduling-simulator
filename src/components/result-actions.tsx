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

    doc.setFontSize(18);
    doc.text(`${result.algorithm} Simulation Results`, 14, 22);
    
    doc.setFontSize(11);
    doc.setTextColor(100);
    const date = new Date().toLocaleString();
    doc.text(`Generated on: ${date}`, 14, 28);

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
    });

    autoTable(doc, {
        head: [['Seek Sequence']],
        // Using standard arrow characters '->' instead of UTF-8 arrows for better PDF support
        body: [[result.seekSequence.join(' -> ')]],
        theme: 'grid'
    });

    doc.save(`${result.algorithm}_simulation_${Date.now()}.pdf`);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mt-6">
      <Button variant="outline" onClick={generatePdf}>
        <FileText className="mr-2 h-4 w-4" />
        Download PDF
      </Button>
    </div>
  )
}
