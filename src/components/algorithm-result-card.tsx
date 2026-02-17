import type { SimulationResult, SimulationInput } from "@/lib/types";
import HeadMovementChart from "./head-movement-chart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import ResultActions from "./result-actions";

interface AlgorithmResultCardProps {
  result: SimulationResult;
  simulationInput: SimulationInput;
}

export default function AlgorithmResultCard({ result, simulationInput }: AlgorithmResultCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{result.algorithm} Results</CardTitle>
        <CardDescription>
          Detailed performance metrics and head movement visualization.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="bg-muted p-3 rounded-lg">
            <p className="text-muted-foreground">Total Head Movement</p>
            <p className="font-bold text-lg">{result.totalMovement}</p>
          </div>
          <div className="bg-muted p-3 rounded-lg">
            <p className="text-muted-foreground">Avg. Seek Time</p>
            <p className="font-bold text-lg">{result.avgSeekTime}</p>
          </div>
          <div className="bg-muted p-3 rounded-lg">
            <p className="text-muted-foreground">Total Seek Time</p>
            <p className="font-bold text-lg">{result.totalSeekTime} ms</p>
          </div>
          <div className="bg-muted p-3 rounded-lg">
            <p className="text-muted-foreground">Time Complexity</p>
            <p className="font-bold text-lg">{result.timeComplexity}</p>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold mb-2">Seek Sequence</h4>
          <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg break-words">
            {result.seekSequence.join(' → ')}
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Head Movement Graph</h4>
          <HeadMovementChart seekSequence={result.seekSequence} />
        </div>
        
        <ResultActions result={result} simulationInput={simulationInput} />
      </CardContent>
    </Card>
  );
}
