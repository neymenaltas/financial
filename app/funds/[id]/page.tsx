'use client';

import Link from 'next/link';
import { useFundDetails } from '@/lib/api/queries';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { TopContributionChart } from '@/components/charts/TopContributionChart';
import { PerformanceChart } from '@/components/charts/PerformanceChart';
import { formatCurrency, formatPercent, getRiskColor } from '@/lib/utils/formatters';

interface FundDetailPageProps {
  params: { id: string };
}

export default function FundDetailPage({ params }: FundDetailPageProps) {
  const { id } = params;
  const { data, isLoading, error, refetch } = useFundDetails(id);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <ErrorMessage
          message="Failed to load fund details. Please try again."
          retry={() => refetch()}
        />
      </div>
    );
  }

  const { fund, contributions, performance } = data;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Funds
          </Link>
        </div>

        {/* Fund Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {fund.name}
              </h1>
              <p className="text-gray-600">{fund.code}</p>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-medium ${getRiskColor(fund.risk)}`}>
              {fund.risk} Risk
            </span>
          </div>

          <p className="text-gray-700 mb-6">{fund.description}</p>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">Total Value</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(fund.totalValue)}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">Performance</p>
              <p className={`text-2xl font-bold ${fund.performance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatPercent(fund.performance)}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">Category</p>
              <p className="text-2xl font-bold text-gray-900">{fund.category}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">Risk Level</p>
              <p className="text-2xl font-bold text-gray-900">{fund.risk}</p>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 gap-6">
          {/* Top Contribution Chart */}
          <TopContributionChart data={contributions} />

          {/* Performance Chart */}
          <PerformanceChart data={performance} />
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            About This Fund
          </h2>
          <div className="prose prose-sm text-gray-600">
            <p>
              This fund provides exposure to {fund.category.toLowerCase()} markets with a {fund.risk.toLowerCase()} risk profile.
              The fund has demonstrated {fund.performance >= 0 ? 'positive' : 'negative'} performance with a 
              {formatPercent(fund.performance)} return.
            </p>
            <p className="mt-4">
              The total assets under management stand at {formatCurrency(fund.totalValue)}, 
              reflecting strong investor confidence and strategic positioning in the market.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
