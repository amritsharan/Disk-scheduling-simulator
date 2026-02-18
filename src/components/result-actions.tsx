"use client"

import { useState } from "react"
import { Wand2, FileText } from "lucide-react"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import ReactMarkdown from 'react-markdown'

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
      setExplanation("Sorry, I couldn't generate an explanation at this time. Please check your API configuration or region availability in the Google Cloud Console.")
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
        // Using standard arrow characters '->' instead of UTF-8 arrows for better PDF support
        body: [[result.seekSequence.join(' -> ')]],
        theme: 'grid'
    });

    doc.save(`${result.algorithm}_simulation_${Date.now()}.pdf`);
  };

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
              <div className="flex flex-col items-center justify-center h-48 space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="text-muted-foreground">Generating step-by-step analysis...</p>
              </div>
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown>{explanation}</ReactMarkdown>
              </div>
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
    </div>
  )
}
