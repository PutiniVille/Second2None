import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { ChartDataPoint } from '../types';

interface PriceChartProps {
  data: ChartDataPoint[];
}

export const PriceChart: React.FC<PriceChartProps> = ({ data }) => {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 20,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="date" 
            stroke="#9ca3af" 
            fontSize={12}
            tick={{ fill: '#6b7280' }}
            tickLine={{ stroke: '#4b5563' }}
          />
          <YAxis 
            stroke="#9ca3af" 
            fontSize={12} 
            tickFormatter={(value) => `${Number(value).toLocaleString()}`}
            domain={['dataMin - 1', 'dataMax + 1']}
            scale="linear"
            tick={{ fill: '#6b7280' }}
            tickLine={{ stroke: '#4b5563' }}
            allowDataOverflow={true}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              borderColor: '#4b5563',
              borderRadius: '0.5rem',
            }}
            labelStyle={{ color: '#d1d5db' }}
            formatter={(value: number) => [value.toFixed(2), 'Price']}
          />
          <Line type="monotone" dataKey="price" stroke="#22d3ee" strokeWidth={2} dot={false} name="Price (USD)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
