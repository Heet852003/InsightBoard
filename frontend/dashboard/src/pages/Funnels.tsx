import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

// Mock funnel data
const initialFunnels = [
  {
    id: 'funnel-1',
    name: 'Signup Flow',
    description: 'Track user journey from landing page to successful signup',
    steps: [
      { name: 'Visit Landing Page', event: 'page_view', properties: { page: '/' }, count: 12500 },
      { name: 'View Signup Form', event: 'page_view', properties: { page: '/signup' }, count: 5600 },
      { name: 'Start Signup', event: 'form_start', properties: { form_id: 'signup_form' }, count: 3200 },
      { name: 'Complete Signup', event: 'signup', properties: {}, count: 1800 },
    ],
    created_at: '2023-05-15T10:30:00Z',
    updated_at: '2023-06-20T14:45:00Z',
  },
  {
    id: 'funnel-2',
    name: 'Purchase Flow',
    description: 'Track user journey from product page to successful purchase',
    steps: [
      { name: 'View Product', event: 'page_view', properties: { page: '/products/:id' }, count: 8700 },
      { name: 'Add to Cart', event: 'add_to_cart', properties: {}, count: 3400 },
      { name: 'View Cart', event: 'page_view', properties: { page: '/cart' }, count: 2800 },
      { name: 'Start Checkout', event: 'checkout_start', properties: {}, count: 2100 },
      { name: 'Complete Purchase', event: 'purchase', properties: {}, count: 1200 },
    ],
    created_at: '2023-06-05T09:15:00Z',
    updated_at: '2023-06-18T11:20:00Z',
  },
  {
    id: 'funnel-3',
    name: 'Content Engagement',
    description: 'Track user engagement with blog content',
    steps: [
      { name: 'Visit Blog List', event: 'page_view', properties: { page: '/blog' }, count: 9500 },
      { name: 'View Blog Post', event: 'page_view', properties: { page: '/blog/:id' }, count: 6200 },
      { name: 'Read 50%', event: 'scroll_depth', properties: { depth: '50%' }, count: 3800 },
      { name: 'Read 100%', event: 'scroll_depth', properties: { depth: '100%' }, count: 2100 },
      { name: 'Share Post', event: 'share', properties: {}, count: 850 },
    ],
    created_at: '2023-04-20T15:45:00Z',
    updated_at: '2023-06-10T08:30:00Z',
  },
];

const Funnels: React.FC = () => {
  const [funnels, setFunnels] = useState(initialFunnels);
  const [selectedFunnel, setSelectedFunnel] = useState(initialFunnels[0]);

  // Calculate conversion rates between steps
  const getConversionRate = (currentStep: number, nextStep: number) => {
    if (currentStep >= selectedFunnel.steps.length - 1) return null;
    
    const currentCount = selectedFunnel.steps[currentStep].count;
    const nextCount = selectedFunnel.steps[nextStep].count;
    
    return ((nextCount / currentCount) * 100).toFixed(1);
  };

  // Calculate overall funnel conversion rate
  const getOverallConversion = () => {
    const firstStep = selectedFunnel.steps[0].count;
    const lastStep = selectedFunnel.steps[selectedFunnel.steps.length - 1].count;
    
    return ((lastStep / firstStep) * 100).toFixed(1);
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Funnels</h1>
          <p className="mt-1 text-sm text-gray-500">Analyze user conversion through defined paths</p>
        </div>
        <div className="mt-4 md:mt-0">
          <button className="btn-primary flex items-center">
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Funnel
          </button>
        </div>
      </div>

      {/* Funnel selection and visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Funnel list */}
        <div className="lg:col-span-1">
          <div className="card h-full">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Your Funnels</h2>
            <div className="space-y-3">
              {funnels.map((funnel) => (
                <div 
                  key={funnel.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${selectedFunnel.id === funnel.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'}`}
                  onClick={() => setSelectedFunnel(funnel)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-900">{funnel.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{funnel.description}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-gray-400 hover:text-gray-500">
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      <button className="text-gray-400 hover:text-red-500">
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                    <span>{funnel.steps.length} steps</span>
                    <span>Updated {new Date(funnel.updated_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Funnel visualization */}
        <div className="lg:col-span-2">
          <div className="card h-full">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900">{selectedFunnel.name}</h2>
                <p className="text-sm text-gray-500 mt-1">{selectedFunnel.description}</p>
              </div>
              <div className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
                {getOverallConversion()}% Overall Conversion
              </div>
            </div>

            {/* Funnel steps visualization */}
            <div className="space-y-4">
              {selectedFunnel.steps.map((step, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-gray-900">{index + 1}. {step.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Event: <span className="font-mono">{step.event}</span>
                        {Object.keys(step.properties).length > 0 && (
                          <span className="ml-2 font-mono">
                            {JSON.stringify(step.properties)}
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-900">{step.count.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">users</div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="h-8 bg-gray-100 rounded-md overflow-hidden">
                    <div 
                      className="h-full bg-indigo-600 flex items-center justify-end px-3"
                      style={{ 
                        width: `${(step.count / selectedFunnel.steps[0].count) * 100}%`,
                      }}
                    >
                      <span className="text-xs font-medium text-white">
                        {((step.count / selectedFunnel.steps[0].count) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  {/* Conversion arrow */}
                  {index < selectedFunnel.steps.length - 1 && (
                    <div className="flex items-center justify-center my-2">
                      <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                      <div className="ml-2 text-sm font-medium text-gray-700">
                        {getConversionRate(index, index + 1)}% conversion
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Funnel insights */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Insights & Recommendations</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Biggest drop-off */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <h3 className="font-medium text-amber-800 mb-2">Biggest Drop-off</h3>
            <p className="text-sm text-amber-700">
              The largest drop in your funnel occurs between <strong>"Start Checkout"</strong> and <strong>"Complete Purchase"</strong> with a 42.9% conversion rate. Consider simplifying your checkout process or adding trust indicators to improve conversion.
            </p>
          </div>
          
          {/* Improvement suggestion */}
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
            <h3 className="font-medium text-emerald-800 mb-2">Improvement Suggestion</h3>
            <p className="text-sm text-emerald-700">
              Users who view product details have a 39.1% chance of adding to cart. Try adding more compelling product descriptions, customer reviews, or special offers to increase this conversion rate.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Funnels;