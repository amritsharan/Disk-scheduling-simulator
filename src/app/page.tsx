"use client";

import { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, type SubmitHandler } from "react-hook-form"
import { collection, doc, writeBatch, serverTimestamp } from 'firebase/firestore';
import { Save, LogIn } from 'lucide-react';
import Link from 'next/link';

import type { SimulationResult, SimulationInput } from '@/lib/types';
import { runSimulations } from '@/lib/algorithms';
import SimulationControls from '@/components/simulation-controls';
import ResultsDisplay from '@/components/results-display';
import ComparisonTable from '@/components/comparison-table';
import ExplanationSection from '@/components/explanation-section';
import { Header } from '@/components/header';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { simulationFormSchema, type SimulationFormValues } from '@/lib/schema';
import { useUser, useFirestore } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export default function Home() {
  const [results, setResults] = useState<SimulationResult[] | null>(null);
  const [simulationInput, setSimulationInput] = useState<SimulationInput | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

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

  const handleSaveResults = async () => {
    if (!user || !firestore || !results || !simulationInput) return;

    setIsSaving(true);
    const batch = writeBatch(firestore);
    
    try {
      // 1. Create Simulation Run
      const runRef = doc(collection(firestore, 'users', user.uid, 'simulationRuns'));
      const runData = {
        name: `Simulation - ${new Date().toLocaleString()}`,
        totalTracks: simulationInput.totalTracks,
        initialHeadPosition: simulationInput.initialHead,
        direction: simulationInput.direction,
        requestQueue: simulationInput.requests,
        runTimestamp: serverTimestamp(),
      };
      batch.set(runRef, runData);

      // 2. Create Algorithm Results
      results.forEach((res) => {
        const resultRef = doc(collection(firestore, 'users', user.uid, 'simulationRuns', runRef.id, 'algorithmResults'));
        const resultData = {
          ownerId: user.uid, // Required for security rules
          simulationRunId: runRef.id,
          algorithmName: res.algorithm,
          totalHeadMovement: res.totalMovement,
          averageSeekTime: res.avgSeekTime,
          totalSeekTimeMs: res.totalSeekTime,
          timeComplexityDescription: res.timeComplexity,
        };
        batch.set(resultRef, resultData);
      });

      await batch.commit();

      toast({
        title: "Simulation Saved",
        description: "Your results have been added to your profile history.",
      });
    } catch (error: any) {
      const permissionError = new FirestorePermissionError({
        path: `users/${user.uid}/simulationRuns`,
        operation: 'create',
      });
      errorEmitter.emit('permission-error', permissionError);
    } finally {
      setIsSaving(false);
    }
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
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Simulation Results</h2>
                  {user ? (
                    <Button 
                      onClick={handleSaveResults} 
                      disabled={isSaving}
                      className="flex items-center gap-2"
                    >
                      <Save className="h-4 w-4" />
                      {isSaving ? "Saving..." : "Save to Profile"}
                    </Button>
                  ) : (
                    <Button variant="outline" asChild className="flex items-center gap-2">
                      <Link href="/signin">
                        <LogIn className="h-4 w-4" />
                        Sign in to save results
                      </Link>
                    </Button>
                  )}
                </div>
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
