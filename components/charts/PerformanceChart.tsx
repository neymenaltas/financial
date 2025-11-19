'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { PerformanceData } from '@/lib/types';
import { formatDate } from '@/lib/utils/formatters';

interface PerformanceChartProps {
  data: PerformanceData;
}

export const PerformanceChart = ({ data }: PerformanceChartProps) => {
  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-semibold text-gray-900">{data.fundName}</p>
          <p className="text-sm text-gray-600">{formatDate(data.date)}</p>
          <p className={`text-sm font-semibold ${data.value >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            Value: {data.value >= 0 ? '+' : ''}{data.value.toFixed(2)}%
          </p>
        </div>
      );
    }
    return null;
  };

  // Format date for X axis
  const formatXAxis = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
  };

  // Prepare chart data with fund name
  const chartData = data.data.map(point => ({
    ...point,
    fundName: data.fundName
  }));

  return (
    <div className="w-full bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Performance</h2>
        <div className="text-right">
          <p className="text-sm text-gray-500">{data.fundName}</p>
          <p className={`text-lg font-semibold ${data.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {data.changePercent >= 0 ? '+' : ''}{data.changePercent.toFixed(2)}%
          </p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="date"
            tickFormatter={formatXAxis}
            angle={-45}
            textAnchor="end"
            height={80}
            tick={{ fontSize: 12, fill: '#666' }}
            interval="preserveStartEnd"
          />
          <YAxis
            tickFormatter={(value) => `${value.toFixed(0)}%`}
            tick={{ fontSize: 12, fill: '#666' }}
            domain={['auto', 'auto']}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={0} stroke="#94a3b8" strokeDasharray="3 3" />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#10b981"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5 bg-green-500"></div>
          <span className="text-sm text-gray-600">{data.fundName}</span>
        </div>
      </div>
    </div>
  );
};
