import { z } from "zod";
import type { Algorithm } from "./types";

const algorithms: [Algorithm | 'ALL', ...(Algorithm | 'ALL')[]] = ["ALL", "FCFS", "SSTF", "SCAN", "C-SCAN", "LOOK", "C-LOOK"];

export const simulationFormSchema = z.object({
  algorithm: z.enum(algorithms),
  totalTracks: z.coerce.number().min(1, "Must be at least 1").max(10000, "Must be 10000 or less"),
  requestString: z.string().refine(val => {
    if (val.trim() === "") return true;
    const parts = val.split(',').map(n => n.trim());
    if (parts.some(p => p === '')) return false; // Handle cases like "1,2," or "1,,2"
    return parts.every(n => !isNaN(parseInt(n, 10)) && parseInt(n, 10) >= 0);
  }, { message: "Must be a comma-separated list of non-negative numbers." }),
  initialHead: z.coerce.number().min(0, "Must be 0 or greater"),
  direction: z.enum(["left", "right"]),
}).refine(data => data.initialHead < data.totalTracks, {
  message: "Initial head must be less than total tracks.",
  path: ["initialHead"],
}).refine(data => {
    if (data.requestString.trim() === '') return true;
    const requests = data.requestString.split(',').map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n));
    return requests.every(req => req < data.totalTracks);
}, {
    message: "All requests must be less than total tracks.",
    path: ["requestString"],
});

export type SimulationFormValues = z.infer<typeof simulationFormSchema>;
