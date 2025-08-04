import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon, ArrowsPointingOutIcon } from '@heroicons/react/24/outline';
import { ChartOptions } from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Mock data for dashboards
const mockDashboards = [
  {
    id: 'dashboard-1',
    name: 'Marketing Overview',
    description: 'Key metrics for marketing performance',
    created_at: '2023-05-10T14:30:00Z',
    updated_at: '2023-06-18T09:15:00Z',
    widgets: [
      {
        id: 'widget-1',
        type: 'line-chart',
        title: 'Website Traffic',
        size: 'large',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            {
              label: 'Organic',
              data: [4500, 5200, 4800, 5800, 6000, 7200],
              borderColor: '#4f46e5',
              backgroundColor: 'rgba(79, 70, 229, 0.1)',
              tension: 0.4,
              fill: true,
            },
            {
              label: 'Paid',
              data: [2800, 3100, 3600, 3200, 3800, 4100],
              borderColor: '#10b981',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              tension: 0.4,
              fill: true,
            },
          ],
        },
      },
      {
        id: 'widget-2',
        type: 'bar-chart',
        title: 'Conversion by Channel',
        size: 'medium',
        data: {
          labels: ['Organic', 'Social', 'Email', 'Referral', 'Direct', 'Paid'],
          datasets: [
            {
              label: 'Conversion Rate (%)',
              data: [3.2, 4.5, 5.8, 2.9, 3.8, 4.2],
              backgroundColor: '#4f46e5',
            },
          ],
        },
      },
      {
        id: 'widget-3',
        type: 'doughnut-chart',
        title: 'Traffic Sources',
        size: 'medium',
        data: {
          labels: ['Organic', 'Social', 'Email', 'Referral', 'Direct', 'Paid'],
          datasets: [
            {
              data: [35, 15, 20, 10, 15, 5],
              backgroundColor: [
                '#4f46e5',
                '#10b981',
                '#f59e0b',
                '#ef4444',
                '#8b5cf6',
                '#ec4899',
              ],
            },
          ],
        },
      },
      {
        id: 'widget-4',
        type: 'stats',
        title: 'Key Metrics',
        size: 'medium',
        data: {
          stats: [
            { name: 'Total Visitors', value: '45,280', change: '+12%' },
            { name: 'Conversion Rate', value: '3.8%', change: '+0.5%' },
            { name: 'Avg. Session', value: '2m 45s', change: '+8%' },
            { name: 'Bounce Rate', value: '42%', change: '-3%' },
          ],
        },
      },
    ],
  },
  {
    id: 'dashboard-2',
    name: 'Product Usage',
    description: 'Metrics about how users interact with the product',
    created_at: '2023-06-05T11:20:00Z',
    updated_at: '2023-06-15T16:45:00Z',
    widgets: [
      {
        id: 'widget-5',
        type: 'line-chart',
        title: 'Daily Active Users',
        size: 'large',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [
            {
              label: 'This Week',
              data: [12500, 11800, 13200, 14500, 13800, 9500, 8200],
              borderColor: '#4f46e5',
              backgroundColor: 'rgba(79, 70, 229, 0.1)',
              tension: 0.4,
              fill: true,
            },
            {
              label: 'Last Week',
              data: [11200, 10500, 12100, 13200, 12500, 8800, 7500],
              borderColor: '#9ca3af',
              backgroundColor: 'rgba(156, 163, 175, 0.1)',
              tension: 0.4,
              fill: true,
              borderDash: [5, 5],
            },
          ],
        },
      },
      {
        id: 'widget-6',
        type: 'bar-chart',
        title: 'Feature Usage',
        size: 'medium',
        data: {
          labels: ['Dashboard', 'Reports', 'Analytics', 'Settings', 'Profile', 'Help'],
          datasets: [
            {
              label: 'Usage Count',
              data: [8500, 6200, 5400, 3200, 2800, 1500],
              backgroundColor: '#4f46e5',
            },
          ],
        },
      },
      {
        id: 'widget-7',
        type: 'stats',
        title: 'Engagement Metrics',
        size: 'medium',
        data: {
          stats: [
            { name: 'Avg. Session', value: '8m 12s', change: '+15%' },
            { name: 'Sessions/User', value: '4.3', change: '+0.8' },
            { name: 'Retention', value: '68%', change: '+5%' },
            { name: 'New Users', value: '1,245', change: '+18%' },
          ],
        },
      },
    ],
  },
];

const chartOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
    },
    tooltip: {
      mode: 'index',
      intersect: false,
    },
  },
  scales: {
    y: {
      type: 'linear',
      beginAtZero: true,
      grid: {
        drawBorder: false,
        display: true,
      },
    },
    x: {
      type: 'category',
      grid: {
        display: false,
      },
    },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'right' as const,
    },
  },
};

const CustomDashboards: React.FC = () => {
  const [dashboards, setDashboards] = useState(mockDashboards);
  const [selectedDashboard, setSelectedDashboard] = useState(mockDashboards[0]);

  // Render widget based on type
  const renderWidget = (widget: any) => {
    switch (widget.type) {
      case 'line-chart':
        return <Line data={widget.data} options={chartOptions} />;
      case 'bar-chart':
        return <Bar data={widget.data} options={chartOptions} />;
      case 'doughnut-chart':
        return <Doughnut data={widget.data} options={doughnutOptions} />;
      case 'stats':
        return (
          <div className="grid grid-cols-2 gap-4">
            {widget.data.stats.map((stat: any, index: number) => (
              <div key={index} className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs font-medium text-gray-500">{stat.name}</p>
                <div className="flex items-end justify-between mt-1">
                  <p className="text-xl font-semibold text-gray-900">{stat.value}</p>
                  <p className={`text-xs font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change}
                  </p>
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Custom Dashboards</h1>
          <p className="mt-1 text-sm text-gray-500">Create and customize dashboards for your specific needs</p>
        </div>
        <div className="mt-4 md:mt-0">
          <button className="btn-primary flex items-center">
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Dashboard
          </button>
        </div>
      </div>

      {/* Dashboard selection and display */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Dashboard list */}
        <div className="lg:col-span-1">
          <div className="card h-full">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Your Dashboards</h2>
            <div className="space-y-3">
              {dashboards.map((dashboard) => (
                <div 
                  key={dashboard.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${selectedDashboard.id === dashboard.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'}`}
                  onClick={() => setSelectedDashboard(dashboard)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-900">{dashboard.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{dashboard.description}</p>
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
                    <span>{dashboard.widgets.length} widgets</span>
                    <span>Updated {new Date(dashboard.updated_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dashboard display */}
        <div className="lg:col-span-3">
          <div className="card">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900">{selectedDashboard.name}</h2>
                <p className="text-sm text-gray-500 mt-1">{selectedDashboard.description}</p>
              </div>
              <div>
                <button className="btn-secondary flex items-center text-sm">
                  <PencilIcon className="h-4 w-4 mr-1" />
                  Edit Layout
                </button>
              </div>
            </div>

            {/* Dashboard widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {selectedDashboard.widgets.map((widget) => (
                <div 
                  key={widget.id} 
                  className={`card border border-gray-200 ${widget.size === 'large' ? 'md:col-span-2' : ''}`}
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-medium text-gray-900">{widget.title}</h3>
                    <div className="flex space-x-2">
                      <button className="text-gray-400 hover:text-gray-500">
                        <ArrowsPointingOutIcon className="h-4 w-4" />
                      </button>
                      <button className="text-gray-400 hover:text-gray-500">
                        <PencilIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="h-64">
                    {renderWidget(widget)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add widget section */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Add Widget</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { type: 'line-chart', name: 'Line Chart', icon: '📈' },
            { type: 'bar-chart', name: 'Bar Chart', icon: '📊' },
            { type: 'doughnut-chart', name: 'Doughnut Chart', icon: '🍩' },
            { type: 'stats', name: 'Stats Cards', icon: '📋' },
          ].map((widgetType) => (
            <div 
              key={widgetType.type}
              className="border border-gray-200 rounded-lg p-4 text-center hover:border-indigo-500 hover:bg-indigo-50 cursor-pointer transition-colors"
            >
              <div className="text-3xl mb-2">{widgetType.icon}</div>
              <h3 className="font-medium text-gray-900">{widgetType.name}</h3>
              <p className="text-xs text-gray-500 mt-1">Add to dashboard</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomDashboards;