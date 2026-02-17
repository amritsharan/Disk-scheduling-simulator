import type { SimulationResult } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface ComparisonTableProps {
  results: SimulationResult[];
}

export default function ComparisonTable({ results }: ComparisonTableProps) {
  if (!results || results.length === 0) {
    return null;
  }

  const bestResult = results.reduce((prev, current) => 
    (prev.totalMovement < current.totalMovement) ? prev : current
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Algorithm Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Algorithm</TableHead>
              <TableHead className="text-right">Total Head Movement</TableHead>
              <TableHead className="text-right">Average Seek Time</TableHead>
              <TableHead className="text-right">Total Seek Time (ms)</TableHead>
              <TableHead>Time Complexity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {results.map((result) => (
              <TableRow 
                key={result.algorithm} 
                className={result.algorithm === bestResult.algorithm ? "bg-accent/20" : ""}
              >
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <span>{result.algorithm}</span>
                    {result.algorithm === bestResult.algorithm && (
                      <Badge variant="default" className="bg-accent text-accent-foreground">Best</Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-right">{result.totalMovement}</TableCell>
                <TableCell className="text-right">{result.avgSeekTime}</TableCell>
                <TableCell className="text-right">{result.totalSeekTime}</TableCell>
                <TableCell>{result.timeComplexity}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
