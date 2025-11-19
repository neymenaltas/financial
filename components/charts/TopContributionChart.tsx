'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ContributionData } from '@/lib/types';

interface TopContributionChartProps {
  data: ContributionData[];
}

export const TopContributionChart = ({ data }: TopContributionChartProps) => {
  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900">{data.fullName}</p>
          <p className={`text-sm ${data.value >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {data.value >= 0 ? '+' : ''}{(data.value * 100).toFixed(2)}%
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom bar color based on value
  const getBarColor = (value: number) => {
    if (value > 0.4) return '#60a5fa'; // blue-400
    if (value > 0.2) return '#93c5fd'; // blue-300
    if (value > 0) return '#bfdbfe'; // blue-200
    if (value > -0.2) return '#fca5a5'; // red-300
    return '#ef4444'; // red-500
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Top 10 Contribution Performance
        </h2>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>YTD</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="name"
            angle={-45}
            textAnchor="end"
            height={100}
            tick={{ fontSize: 12, fill: '#666' }}
          />
          <YAxis
            tickFormatter={(value) => `${(value * 100).toFixed(1)}%`}
            tick={{ fontSize: 12, fill: '#666' }}
            domain={[-0.5, 1.0]}
            ticks={[-0.5, 0, 0.5, 1.0]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.value)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
