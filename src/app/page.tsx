"use client";

import { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, type SubmitHandler } from "react-hook-form"

import type { SimulationResult, SimulationInput } from '@/lib/types';
import { runSimulations } from '@/lib/algorithms';
import SimulationControls from '@/components/simulation-controls';
import ResultsDisplay from '@/components/results-display';
import ComparisonTable from '@/components/comparison-table';
import ExplanationSection from '@/components/explanation-section';
import { Header } from '@/components/header';
import { Separator } from '@/components/ui/separator';
import { simulationFormSchema, type SimulationFormValues } from '@/lib/schema';

export default function Home() {
  const [results, setResults] = useState<SimulationResult[] | null>(null);
  const [simulationInput, setSimulationInput] = useState<SimulationInput | null>(null);

  const form = useForm<SimulationFormValues>({
    resolver: zodResolver(simulationFormSchema),
    defaultValues: {
      algorithm: "ALL",
      totalTracks: 200,
      requestString: "82, 170, 43, 140, 24, 16, 190",
      initialHead: 50,
      direction: "right",
    },
  });

  const onSubmit: SubmitHandler<SimulationFormValues> = (data) => {
    const requests = data.requestString.split(',').map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n));
    
    const currentSimulationInput: SimulationInput = {
      ...data,
      requests,
    };

    setSimulationInput(currentSimulationInput);
    const simulationResults = runSimulations(currentSimulationInput);
    setResults(simulationResults);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 xl:col-span-3">
            <SimulationControls form={form} onSubmit={onSubmit} />
          </div>
          <div className="lg:col-span-8 xl:col-span-9">
            {results && simulationInput ? (
              <div className="space-y-8">
                {results.length > 1 && <ComparisonTable results={results} />}
                <ResultsDisplay results={results} simulationInput={simulationInput} />
              </div>
            ) : (
               <div className="flex items-center justify-center h-full bg-card rounded-lg border border-dashed shadow-sm min-h-[400px]">
                <div className="text-center text-muted-foreground">
                  <p className="text-lg">Welcome to DiskSim Pro</p>
                  <p>Configure your simulation and click "Run Simulation" to see the results.</p>
                </div>
              </div>
            )}
          </div>
        </div>
        <Separator className="my-12" />
        <ExplanationSection />
      </main>
    </div>
  );
}
