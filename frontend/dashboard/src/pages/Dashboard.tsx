import React from 'react';
import {
  ArrowUpIcon,
  ArrowDownIcon,
  UsersIcon,
  CursorClickIcon,
  ShoppingBagIcon,
  CreditCardIcon,
} from '@heroicons/react/solid';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartOptions,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Mock data for charts
const last7Days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const lineChartData = {
  labels: last7Days,
  datasets: [
    {
      label: 'Active Users',
      data: [1200, 1900, 3000, 5000, 4000, 3000, 6500],
      borderColor: '#4f46e5',
      backgroundColor: 'rgba(79, 70, 229, 0.1)',
      tension: 0.4,
      fill: true,
    },
  ],
};

const barChartData = {
  labels: last7Days,
  datasets: [
    {
      label: 'Page Views',
      data: [4500, 5000, 6000, 5500, 7000, 9000, 8500],
      backgroundColor: '#4f46e5',
    },
  ],
};

const lineChartOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      mode: 'index',
      intersect: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {},
    },
    x: {
      grid: {
        display: false,
      },
    },
  },
};

const barChartOptions: ChartOptions<'bar'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      mode: 'index',
      intersect: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: { }
    },
    x: {
      grid: {
        display: false,
      },
    },
  },
};

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">An overview of your product analytics</p>
        </div>
        <div className="mt-4 md:mt-0">
          <button className="btn-primary">
            Export Report
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Active Users */}
        <div className="card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Active Users</p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">6,521</p>
            </div>
            <div className="flex items-center text-sm font-medium text-green-600">
              <ArrowUpIcon className="h-4 w-4 mr-1" />
              <span>12%</span>
            </div>
          </div>
          <div className="mt-4 h-10">
            <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-1 bg-indigo-600 rounded-full" style={{ width: '75%' }} />
            </div>
            <p className="mt-1 text-xs text-gray-500">75% of target</p>
          </div>
        </div>

        {/* Page Views */}
        <div className="card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Page Views</p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">42,368</p>
            </div>
            <div className="flex items-center text-sm font-medium text-green-600">
              <ArrowUpIcon className="h-4 w-4 mr-1" />
              <span>8%</span>
            </div>
          </div>
          <div className="mt-4 h-10">
            <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-1 bg-indigo-600 rounded-full" style={{ width: '90%' }} />
            </div>
            <p className="mt-1 text-xs text-gray-500">90% of target</p>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Conversion Rate</p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">3.2%</p>
            </div>
            <div className="flex items-center text-sm font-medium text-red-600">
              <ArrowDownIcon className="h-4 w-4 mr-1" />
              <span>2%</span>
            </div>
          </div>
          <div className="mt-4 h-10">
            <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-1 bg-indigo-600 rounded-full" style={{ width: '60%' }} />
            </div>
            <p className="mt-1 text-xs text-gray-500">60% of target</p>
          </div>
        </div>

        {/* Bounce Rate */}
        <div className="card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Bounce Rate</p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">28%</p>
            </div>
            <div className="flex items-center text-sm font-medium text-green-600">
              <ArrowDownIcon className="h-4 w-4 mr-1" />
              <span>5%</span>
            </div>
          </div>
          <div className="mt-4 h-10">
            <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-1 bg-indigo-600 rounded-full" style={{ width: '85%' }} />
            </div>
            <p className="mt-1 text-xs text-gray-500">85% of target</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Users Chart */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-gray-900">Active Users</h2>
            <div className="text-sm font-medium text-green-600 flex items-center">
              <ArrowUpIcon className="h-4 w-4 mr-1" />
              <span>12% from last week</span>
            </div>
          </div>
          <div className="h-80">
            <Line data={lineChartData} options={lineChartOptions} />
          </div>
        </div>

        {/* Page Views Chart */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-gray-900">Page Views</h2>
            <div className="text-sm font-medium text-green-600 flex items-center">
              <ArrowUpIcon className="h-4 w-4 mr-1" />
              <span>8% from last week</span>
            </div>
          </div>
          <div className="h-80">
            <Bar data={barChartData} options={barChartOptions} />
          </div>
        </div>
      </div>

      {/* Top Pages */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Top Pages</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Page</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Views</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unique Visitors</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bounce Rate</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg. Time</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {[
                { page: '/home', views: 12453, visitors: 8234, bounce: '23%', time: '2m 45s' },
                { page: '/products', views: 8763, visitors: 5823, bounce: '31%', time: '1m 56s' },
                { page: '/pricing', views: 6453, visitors: 4332, bounce: '28%', time: '3m 12s' },
                { page: '/blog', views: 5342, visitors: 3845, bounce: '35%', time: '2m 10s' },
                { page: '/contact', views: 3254, visitors: 2456, bounce: '42%', time: '1m 35s' },
              ].map((item, index) => (
                <tr key={index}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.page}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{item.views.toLocaleString()}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{item.visitors.toLocaleString()}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{item.bounce}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{item.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;