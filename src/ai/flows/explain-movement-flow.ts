'use server';
/**
 * @fileOverview A flow for explaining disk head movement.
 *
 * - explainMovement - A function that generates an explanation for a disk scheduling simulation.
 * - ExplainMovementInput - The input type for the explainMovement function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { SimulationResult } from '@/lib/types';

const ExplainMovementInputSchema = z.object({
  algorithm: z.string().describe('The name of the disk scheduling algorithm used.'),
  initialHead: z.number().describe('The initial position of the disk head.'),
  requests: z.string().describe('The queue of I/O requests as a comma-separated string.'),
  seekSequence: z.string().describe('The sequence of tracks visited by the head, separated by arrows.'),
  totalMovement: z.number().describe('The total number of tracks the head moved.'),
  direction: z.string().optional().describe('The initial direction of head movement for SCAN/LOOK algorithms.'),
});

export type ExplainMovementInput = z.infer<typeof ExplainMovementInputSchema>;

const prompt = ai.definePrompt({
  name: 'explainMovementPrompt',
  input: { schema: ExplainMovementInputSchema },
  prompt: `
    You are an expert in operating systems and disk scheduling algorithms.
    Your task is to provide a clear, step-by-step explanation of how the disk head moves to service a queue of requests for a given algorithm.

    **Algorithm:** {{{algorithm}}}
    **Initial Head Position:** {{{initialHead}}}
    **Request Queue:** [{{{requests}}}]
    {{#if direction}}
    **Initial Direction:** {{{direction}}}
    {{/if}}
    **Total Head Movement:** {{{totalMovement}}}
    **Seek Sequence:** {{{seekSequence}}}

    **Instructions:**
    1.  Start by stating the algorithm's core principle in one sentence.
    2.  Explain the process step-by-step, following the 'Seek Sequence'. For each step, explain *why* that specific request was chosen next based on the algorithm's rules.
    3.  Mention the movement calculation for each step (e.g., "moves from track X to Y, which is a movement of |X - Y| tracks").
    4.  Conclude with a summary of the total movement.
    5.  Format the output in Markdown for readability. Use headings, bold text, and lists.

    **Example for SSTF:**

    ### SSTF (Shortest Seek Time First) Explanation

    SSTF prioritizes the request closest to the current head position to minimize seek time.

    **Step-by-step Breakdown:**

    *   **Start:** The head begins at track **50**.
    *   **Step 1:** The closest request to 50 is **43**. The head moves from 50 to 43, a movement of 7 tracks.
    *   **Step 2:** From 43, the closest request is **24**. The head moves from 43 to 24, a movement of 19 tracks.
    *   ... and so on.

    Begin your explanation now.
  `,
});

const explainMovementFlow = ai.defineFlow(
  {
    name: 'explainMovementFlow',
    inputSchema: ExplainMovementInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    try {
      const { output } = await prompt(input);
      return output || 'No explanation could be generated.';
    } catch (error) {
      console.error("Genkit Flow Error:", error);
      throw error;
    }
  }
);


export async function explainMovement(
  result: SimulationResult,
  initialHead: number,
  requests: number[],
  direction?: 'left' | 'right'
): Promise<string> {
    const input: ExplainMovementInput = {
        algorithm: result.algorithm,
        initialHead,
        requests: requests.join(', '),
        seekSequence: result.seekSequence.join(' -> '),
        totalMovement: result.totalMovement,
        direction,
    };
  return explainMovementFlow(input);
}
