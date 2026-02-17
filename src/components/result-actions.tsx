"use client"

import { useState } from "react"
import { Wand2, Download, FileText, FileJson } from "lucide-react"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import { saveAs } from "file-saver"

import type { SimulationResult, SimulationInput } from "@/lib/types"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter,
} from "@/components/ui/dialog"
import { explainMovement } from "@/ai/flows/explain-movement-flow"
import { ScrollArea } from "./ui/scroll-area"

interface ResultActionsProps {
  result: SimulationResult;
  simulationInput: SimulationInput;
}

export default function ResultActions({ result, simulationInput }: ResultActionsProps) {
  const [explanation, setExplanation] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleGetExplanation = async () => {
    setIsLoading(true)
    setIsDialogOpen(true)
    try {
      const generatedExplanation = await explainMovement(
        result,
        simulationInput.initialHead,
        simulationInput.requests,
        simulationInput.direction
      );
      setExplanation(generatedExplanation)
    } catch (error) {
      console.error("Failed to get AI explanation:", error)
      setExplanation("Sorry, I couldn't generate an explanation at this time.")
    } finally {
      setIsLoading(false)
    }
  }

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
        body: [[result.seekSequence.join(' → ')]],
        theme: 'grid'
    });

    doc.save(`${result.algorithm}_simulation_${Date.now()}.pdf`);
  };

  const generateWordDoc = async () => {
    const htmlToDocx = (await import('html-to-docx')).default;
    
    const contentHtml = `
      <h1>${result.algorithm} Simulation Results</h1>
      <p>Generated on: ${new Date().toLocaleString()}</p>
      <h2>Metrics</h2>
      <table border="1" cellpadding="5" cellspacing="0" style="width:100%; border-collapse: collapse;">
        <tr><td style="font-weight:bold;">Algorithm</td><td>${result.algorithm}</td></tr>
        <tr><td style="font-weight:bold;">Total Head Movement</td><td>${result.totalMovement} tracks</td></tr>
        <tr><td style="font-weight:bold;">Average Seek Time</td><td>${result.avgSeekTime} tracks/request</td></tr>
        <tr><td style="font-weight:bold;">Total Seek Time</td><td>${result.totalSeekTime} ms</td></tr>
        <tr><td style="font-weight:bold;">Time Complexity</td><td>${result.timeComplexity}</td></tr>
      </table>
      <h2>Seek Sequence</h2>
      <p>${result.seekSequence.join(' → ')}</p>
    `;

    const fileBuffer = await htmlToDocx(contentHtml, undefined, {
        table: { row: { cantSplit: true } },
        footer: true,
        pageNumber: true,
    });

    saveAs(fileBuffer as Blob, `${result.algorithm}_simulation_${Date.now()}.docx`);
  }


  return (
    <div className="flex flex-wrap items-center gap-2 mt-6">
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" onClick={handleGetExplanation} disabled={isLoading}>
            <Wand2 className="mr-2 h-4 w-4" />
            {isLoading ? "Thinking..." : "Get AI Explanation"}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>AI Explanation for {result.algorithm}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] p-4">
            {isLoading ? (
              <div className="flex items-center justify-center h-48">
                <p>Generating explanation...</p>
              </div>
            ) : (
              <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: explanation.replace(/\n/g, '<br />') }}
              />
            )}
          </ScrollArea>
           <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Close
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <Button variant="outline" onClick={generatePdf}>
        <FileText className="mr-2 h-4 w-4" />
        Download PDF
      </Button>
      <Button variant="outline" onClick={generateWordDoc}>
        <FileJson className="mr-2 h-4 w-4" />
        Download Word
      </Button>
    </div>
  )
}
