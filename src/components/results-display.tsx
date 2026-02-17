import type { SimulationResult, SimulationInput } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AlgorithmResultCard from "./algorithm-result-card";

interface ResultsDisplayProps {
  results: SimulationResult[];
  simulationInput: SimulationInput;
}

export default function ResultsDisplay({ results, simulationInput }: ResultsDisplayProps) {
  if (!results || results.length === 0) {
    return null;
  }

  return (
    <Tabs defaultValue={results[0].algorithm} className="w-full">
      <TabsList className="grid w-full grid-cols-3 md:grid-cols-6">
        {results.map((result) => (
          <TabsTrigger key={result.algorithm} value={result.algorithm}>
            {result.algorithm}
          </TabsTrigger>
        ))}
      </TabsList>
      {results.map((result) => (
        <TabsContent key={result.algorithm} value={result.algorithm}>
          <AlgorithmResultCard result={result} simulationInput={simulationInput} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
