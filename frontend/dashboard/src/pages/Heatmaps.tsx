import React, { useState } from 'react';
import { PlusIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

// Mock heatmap data
const mockHeatmaps = [
  {
    id: 'heatmap-1',
    name: 'Homepage Clicks',
    url: 'https://example.com/',
    created_at: '2023-06-10T14:30:00Z',
    updated_at: '2023-06-20T09:15:00Z',
    device_type: 'desktop',
    total_views: 12500,
    total_clicks: 3450,
    screenshot_url: 'https://via.placeholder.com/800x600?text=Homepage+Screenshot',
  },
  {
    id: 'heatmap-2',
    name: 'Product Page Clicks',
    url: 'https://example.com/products/featured',
    created_at: '2023-06-05T11:20:00Z',
    updated_at: '2023-06-19T16:45:00Z',
    device_type: 'desktop',
    total_views: 8700,
    total_clicks: 2100,
    screenshot_url: 'https://via.placeholder.com/800x600?text=Product+Page+Screenshot',
  },
  {
    id: 'heatmap-3',
    name: 'Checkout Page (Mobile)',
    url: 'https://example.com/checkout',
    created_at: '2023-06-12T08:45:00Z',
    updated_at: '2023-06-18T13:30:00Z',
    device_type: 'mobile',
    total_views: 5200,
    total_clicks: 1800,
    screenshot_url: 'https://via.placeholder.com/375x667?text=Mobile+Checkout+Screenshot',
  },
  {
    id: 'heatmap-4',
    name: 'Blog Article Engagement',
    url: 'https://example.com/blog/top-tips',
    created_at: '2023-06-08T15:10:00Z',
    updated_at: '2023-06-17T10:20:00Z',
    device_type: 'desktop',
    total_views: 6300,
    total_clicks: 1250,
    screenshot_url: 'https://via.placeholder.com/800x600?text=Blog+Article+Screenshot',
  },
];

// Mock click data points for heatmap visualization
const generateMockClickData = (count: number, width: number, height: number) => {
  const clicks = [];
  for (let i = 0; i < count; i++) {
    clicks.push({
      x: Math.floor(Math.random() * width),
      y: Math.floor(Math.random() * height),
      value: Math.floor(Math.random() * 10) + 1, // 1-10 intensity
    });
  }
  return clicks;
};

const Heatmaps: React.FC = () => {
  const [selectedHeatmap, setSelectedHeatmap] = useState(mockHeatmaps[0]);
  const [heatmapType, setHeatmapType] = useState('clicks'); // clicks, moves, scrolls
  
  // Generate mock click data for visualization
  const mockClickData = generateMockClickData(100, 800, 600);
  
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Heatmaps</h1>
          <p className="mt-1 text-sm text-gray-500">Visualize user interactions on your website</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button className="btn-secondary flex items-center">
            <ArrowPathIcon className="h-4 w-4 mr-2" />
            Refresh Data
          </button>
          <button className="btn-primary flex items-center">
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Heatmap
          </button>
        </div>
      </div>

      {/* Heatmap selection and visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Heatmap list */}
        <div className="lg:col-span-1">
          <div className="card h-full">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Your Heatmaps</h2>
            <div className="space-y-3">
              {mockHeatmaps.map((heatmap) => (
                <div 
                  key={heatmap.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${selectedHeatmap.id === heatmap.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'}`}
                  onClick={() => setSelectedHeatmap(heatmap)}
                >
                  <h3 className="font-medium text-gray-900">{heatmap.name}</h3>
                  <p className="text-xs text-gray-500 mt-1 truncate">{heatmap.url}</p>
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                      {heatmap.device_type}
                    </span>
                    <span className="text-gray-500">
                      {new Date(heatmap.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Heatmap visualization */}
        <div className="lg:col-span-3">
          <div className="card h-full">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900">{selectedHeatmap.name}</h2>
                <p className="text-sm text-gray-500 mt-1">{selectedHeatmap.url}</p>
              </div>
              
              {/* Heatmap type selector */}
              <div className="mt-4 sm:mt-0">
                <div className="inline-flex rounded-md shadow-sm">
                  <button
                    type="button"
                    className={`relative inline-flex items-center rounded-l-md px-3 py-2 text-sm font-medium ${heatmapType === 'clicks' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'}`}
                    onClick={() => setHeatmapType('clicks')}
                  >
                    Clicks
                  </button>
                  <button
                    type="button"
                    className={`relative -ml-px inline-flex items-center px-3 py-2 text-sm font-medium ${heatmapType === 'moves' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'}`}
                    onClick={() => setHeatmapType('moves')}
                  >
                    Mouse Moves
                  </button>
                  <button
                    type="button"
                    className={`relative -ml-px inline-flex items-center rounded-r-md px-3 py-2 text-sm font-medium ${heatmapType === 'scrolls' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'}`}
                    onClick={() => setHeatmapType('scrolls')}
                  >
                    Scrolls
                  </button>
                </div>
              </div>
            </div>

            {/* Heatmap stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs font-medium text-gray-500">Total Views</p>
                <p className="text-xl font-semibold text-gray-900 mt-1">{selectedHeatmap.total_views.toLocaleString()}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs font-medium text-gray-500">Total Clicks</p>
                <p className="text-xl font-semibold text-gray-900 mt-1">{selectedHeatmap.total_clicks.toLocaleString()}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs font-medium text-gray-500">Click Rate</p>
                <p className="text-xl font-semibold text-gray-900 mt-1">
                  {((selectedHeatmap.total_clicks / selectedHeatmap.total_views) * 100).toFixed(1)}%
                </p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs font-medium text-gray-500">Device Type</p>
                <p className="text-xl font-semibold text-gray-900 mt-1 capitalize">{selectedHeatmap.device_type}</p>
              </div>
            </div>

            {/* Heatmap visualization */}
            <div className="relative border border-gray-200 rounded-lg overflow-hidden">
              {/* Screenshot */}
              <img 
                src={selectedHeatmap.screenshot_url} 
                alt={`Screenshot of ${selectedHeatmap.name}`}
                className="w-full h-auto"
              />
              
              {/* Heatmap overlay */}
              <div className="absolute inset-0">
                <svg width="100%" height="100%" className="absolute inset-0">
                  <defs>
                    <radialGradient id="clickGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                      <stop offset="0%" stopColor="rgba(239, 68, 68, 0.9)" />
                      <stop offset="100%" stopColor="rgba(239, 68, 68, 0)" />
                    </radialGradient>
                  </defs>
                  
                  {/* Render click points */}
                  {heatmapType === 'clicks' && mockClickData.map((click, index) => (
                    <circle 
                      key={index}
                      cx={click.x}
                      cy={click.y}
                      r={click.value * 5}
                      fill="url(#clickGradient)"
                      opacity={0.7}
                    />
                  ))}
                </svg>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-24 h-4 bg-gradient-to-r from-transparent to-red-500 rounded" />
                <div className="flex justify-between w-24 text-xs text-gray-500">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Insights & Recommendations</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Click concentration */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-medium text-blue-800 mb-2">Click Concentration</h3>
            <p className="text-sm text-blue-700">
              The highest concentration of clicks is in the top-right section of the page, around the "Sign Up" button. This indicates strong user interest in this call-to-action.
            </p>
          </div>
          
          {/* Improvement suggestion */}
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
            <h3 className="font-medium text-emerald-800 mb-2">Improvement Suggestion</h3>
            <p className="text-sm text-emerald-700">
              There are very few clicks on the middle section of the page featuring your product benefits. Consider redesigning this section to make it more engaging or moving it higher on the page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Heatmaps;