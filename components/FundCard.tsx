'use client';

import Link from 'next/link';
import { Fund } from '@/lib/types';
import { formatCurrency, formatPercent, getRiskColor, getPerformanceColor } from '@/lib/utils/formatters';

interface FundCardProps {
  fund: Fund;
}

export const FundCard = ({ fund }: FundCardProps) => {
  return (
    <Link href={`/funds/${fund.id}`}>
      <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-6 cursor-pointer border border-gray-100 hover:border-blue-200">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {fund.name}
            </h3>
            <p className="text-sm text-gray-500">{fund.code}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskColor(fund.risk)}`}>
            {fund.risk} Risk
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {fund.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 mb-1">Total Value</p>
            <p className="text-lg font-semibold text-gray-900">
              {formatCurrency(fund.totalValue)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Performance</p>
            <p className={`text-lg font-semibold ${getPerformanceColor(fund.performance)}`}>
              {formatPercent(fund.performance)}
            </p>
          </div>
        </div>

        {/* Category Badge */}
        <div className="mt-4">
          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
            {fund.category}
          </span>
        </div>
      </div>
    </Link>
  );
};
