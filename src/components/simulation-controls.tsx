"use client"

import type { UseFormReturn, SubmitHandler } from "react-hook-form"
import { Wand2, ChevronLeft, ChevronRight } from "lucide-react"

import { generateRequests } from "@/lib/request-generator"
import type { SimulationMode, Algorithm } from "@/lib/types"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { SimulationFormValues } from "@/lib/schema"

interface SimulationControlsProps {
  form: UseFormReturn<SimulationFormValues>;
  onSubmit: SubmitHandler<SimulationFormValues>;
}

const algorithms: { value: Algorithm | 'ALL', label: string }[] = [
    { value: 'ALL', label: 'All Algorithms' },
    { value: 'FCFS', label: 'FCFS' },
    { value: 'SSTF', label: 'SSTF' },
    { value: 'SCAN', label: 'SCAN' },
    { value: 'C-SCAN', label: 'C-SCAN' },
    { value: 'LOOK', label: 'LOOK' },
    { value: 'C-LOOK', label: 'C-LOOK' },
];


export default function SimulationControls({ form, onSubmit }: SimulationControlsProps) {
  const handleGenerateRequests = (mode: SimulationMode) => {
    const maxTrack = form.getValues("totalTracks");
    const requests = generateRequests(mode, maxTrack);
    form.setValue("requestString", requests.join(", "), { shouldValidate: true });
  };

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Simulation Controls</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="algorithm"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Algorithm</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an algorithm" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {algorithms.map(algo => (
                        <SelectItem key={algo.value} value={algo.value}>{algo.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="totalTracks"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total Disk Tracks</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="initialHead"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Initial Head Position</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="requestString"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>I/O Request Queue</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 82, 170, 43" {...field} />
                  </FormControl>
                  <FormDescription>Comma-separated track numbers.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="space-y-2">
              <FormLabel>Generate Requests</FormLabel>
              <div className="flex items-center gap-2">
                <Select onValueChange={(value: SimulationMode) => handleGenerateRequests(value)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a mode..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low Load (10)</SelectItem>
                    <SelectItem value="high">High Load (100)</SelectItem>
                    <SelectItem value="clustered">Clustered (50)</SelectItem>
                    <SelectItem value="random">Random (50)</SelectItem>
                  </SelectContent>
                </Select>
                <Button type="button" variant="outline" size="icon" onClick={() => handleGenerateRequests('random')}>
                  <Wand2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <FormField
              control={form.control}
              name="direction"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Initial Direction (for SCAN/LOOK)</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-4"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="left" id="left" />
                        </FormControl>
                        <FormLabel htmlFor="left" className="font-normal flex items-center gap-1">
                          <ChevronLeft className="h-4 w-4" /> Left
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="right" id="right" />
                        </FormControl>
                        <FormLabel htmlFor="right" className="font-normal flex items-center gap-1">
                          <ChevronRight className="h-4 w-4" /> Right
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? 'Simulating...' : 'Run Simulation'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
