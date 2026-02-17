"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface HeadMovementChartProps {
  seekSequence: number[];
}

export default function HeadMovementChart({ seekSequence }: HeadMovementChartProps) {
  const data = seekSequence.map((track, index) => ({
    step: index,
    track: track,
  }));

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer>
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="step" label={{ value: 'Execution Order', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'Track Number', angle: -90, position: 'insideLeft' }} />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(var(--background))',
              borderColor: 'hsl(var(--border))'
            }}
          />
          <Legend verticalAlign="top" height={36} />
          <Line type="monotone" dataKey="track" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
