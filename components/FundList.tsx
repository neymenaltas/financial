'use client';

import { useState } from 'react';
import { useFunds } from '@/lib/api/queries';
import { useFundStore } from '@/lib/store/fundStore';
import { FundCard } from './FundCard';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { ErrorMessage } from './ui/ErrorMessage';

export const FundList = () => {
  const { data, isLoading, error, refetch } = useFunds();
  const { filters, setFilters } = useFundStore();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter funds based on state
  const filteredFunds = data?.funds.filter((fund) => {
    const matchesSearch = searchQuery === '' || 
      fund.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fund.code.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filters.category === '' || fund.category === filters.category;
    const matchesRisk = filters.risk === '' || fund.risk === filters.risk;

    return matchesSearch && matchesCategory && matchesRisk;
  }) || [];

  // Get unique categories and risks
  const categories = Array.from(new Set(data?.funds.map(f => f.category) || []));
  const riskLevels = ['Low', 'Medium', 'High'];

  if (isLoading) return <LoadingSpinner size="lg" />;
  if (error) return <ErrorMessage retry={() => refetch()} />;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Investment Funds
        </h1>
        <p className="text-gray-600">
          Browse and compare our investment fund offerings
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or code..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Risk Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Risk Level
            </label>
            <select
              value={filters.risk}
              onChange={(e) => setFilters({ risk: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Risk Levels</option>
              {riskLevels.map((risk) => (
                <option key={risk} value={risk}>
                  {risk}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear Filters */}
        {(searchQuery || filters.category || filters.risk) && (
          <button
            onClick={() => {
              setSearchQuery('');
              setFilters({ category: '', risk: '' });
            }}
            className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          Showing {filteredFunds.length} of {data?.total || 0} funds
        </p>
      </div>

      {/* Fund Grid */}
      {filteredFunds.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No funds found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFunds.map((fund) => (
            <FundCard key={fund.id} fund={fund} />
          ))}
        </div>
      )}
    </div>
  );
};
