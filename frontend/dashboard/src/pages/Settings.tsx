import React, { useState } from 'react';
import { CheckIcon } from '@heroicons/react/24/outline';

const Settings: React.FC = () => {
  // State for form values
  const [generalSettings, setGeneralSettings] = useState({
    companyName: 'Acme Inc.',
    websiteUrl: 'https://example.com',
    timezone: 'UTC',
    dateFormat: 'MM/DD/YYYY',
  });

  const [apiSettings, setApiSettings] = useState({
    apiKey: 'sk_test_51H4q6kJh3BsrqX5v8JHh6HKah7d',
    endpointUrl: 'https://api.insightboard.io/v1',
    maxEventsPerBatch: '100',
    flushInterval: '30',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    slackNotifications: false,
    slackWebhookUrl: '',
    dailyReports: true,
    weeklyReports: true,
    alertThreshold: '10',
  });

  const [dataRetentionSettings, setDataRetentionSettings] = useState({
    retentionPeriod: '12',
    autoDeleteOldData: true,
    exportBeforeDelete: true,
    samplingRate: '100',
  });

  // State for success messages
  const [showSuccess, setShowSuccess] = useState({
    general: false,
    api: false,
    notifications: false,
    dataRetention: false,
  });

  // Handle form submissions
  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setShowSuccess({ ...showSuccess, general: true });
      setTimeout(() => setShowSuccess({ ...showSuccess, general: false }), 3000);
    }, 500);
  };

  const handleApiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setShowSuccess({ ...showSuccess, api: true });
      setTimeout(() => setShowSuccess({ ...showSuccess, api: false }), 3000);
    }, 500);
  };

  const handleNotificationsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setShowSuccess({ ...showSuccess, notifications: true });
      setTimeout(() => setShowSuccess({ ...showSuccess, notifications: false }), 3000);
    }, 500);
  };

  const handleDataRetentionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setShowSuccess({ ...showSuccess, dataRetention: true });
      setTimeout(() => setShowSuccess({ ...showSuccess, dataRetention: false }), 3000);
    }, 500);
  };

  // Handle input changes
  const handleGeneralChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setGeneralSettings({ ...generalSettings, [name]: value });
  };

  const handleApiChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setApiSettings({ ...apiSettings, [name]: value });
  };

  const handleNotificationsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const newValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setNotificationSettings({ ...notificationSettings, [name]: newValue });
  };

  const handleDataRetentionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const newValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setDataRetentionSettings({ ...dataRetentionSettings, [name]: newValue });
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">Manage your account and application settings</p>
      </div>

      {/* Settings sections */}
      <div className="grid grid-cols-1 gap-6">
        {/* General Settings */}
        <div className="card">
          <form onSubmit={handleGeneralSubmit}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900">General Settings</h2>
                <p className="text-sm text-gray-500 mt-1">Basic configuration for your account</p>
              </div>
              <div className="flex items-center">
                {showSuccess.general && (
                  <div className="mr-3 flex items-center text-sm text-green-600">
                    <CheckIcon className="h-5 w-5 mr-1" />
                    Saved successfully
                  </div>
                )}
                <button type="submit" className="btn-primary">
                  Save Changes
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={generalSettings.companyName}
                  onChange={handleGeneralChange}
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="websiteUrl" className="block text-sm font-medium text-gray-700 mb-1">
                  Website URL
                </label>
                <input
                  type="url"
                  id="websiteUrl"
                  name="websiteUrl"
                  value={generalSettings.websiteUrl}
                  onChange={handleGeneralChange}
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="timezone" className="block text-sm font-medium text-gray-700 mb-1">
                  Timezone
                </label>
                <select
                  id="timezone"
                  name="timezone"
                  value={generalSettings.timezone}
                  onChange={handleGeneralChange}
                  className="input"
                >
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">Eastern Time (ET)</option>
                  <option value="America/Chicago">Central Time (CT)</option>
                  <option value="America/Denver">Mountain Time (MT)</option>
                  <option value="America/Los_Angeles">Pacific Time (PT)</option>
                  <option value="Europe/London">London</option>
                  <option value="Europe/Paris">Paris</option>
                  <option value="Asia/Tokyo">Tokyo</option>
                </select>
              </div>
              <div>
                <label htmlFor="dateFormat" className="block text-sm font-medium text-gray-700 mb-1">
                  Date Format
                </label>
                <select
                  id="dateFormat"
                  name="dateFormat"
                  value={generalSettings.dateFormat}
                  onChange={handleGeneralChange}
                  className="input"
                >
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </form>
        </div>

        {/* API Settings */}
        <div className="card">
          <form onSubmit={handleApiSubmit}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900">API Settings</h2>
                <p className="text-sm text-gray-500 mt-1">Configure your API access and settings</p>
              </div>
              <div className="flex items-center">
                {showSuccess.api && (
                  <div className="mr-3 flex items-center text-sm text-green-600">
                    <CheckIcon className="h-5 w-5 mr-1" />
                    Saved successfully
                  </div>
                )}
                <button type="submit" className="btn-primary">
                  Save Changes
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 mb-1">
                  API Key
                </label>
                <div className="flex">
                  <input
                    type="text"
                    id="apiKey"
                    name="apiKey"
                    value={apiSettings.apiKey}
                    onChange={handleApiChange}
                    className="input rounded-r-none flex-1"
                    readOnly
                  />
                  <button
                    type="button"
                    className="btn-secondary rounded-l-none border-l-0"
                    onClick={() => navigator.clipboard.writeText(apiSettings.apiKey)}
                  >
                    Copy
                  </button>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Keep this key secret. Do not share it in client-side code.
                </p>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="endpointUrl" className="block text-sm font-medium text-gray-700 mb-1">
                  API Endpoint URL
                </label>
                <input
                  type="url"
                  id="endpointUrl"
                  name="endpointUrl"
                  value={apiSettings.endpointUrl}
                  onChange={handleApiChange}
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="maxEventsPerBatch" className="block text-sm font-medium text-gray-700 mb-1">
                  Max Events Per Batch
                </label>
                <input
                  type="number"
                  id="maxEventsPerBatch"
                  name="maxEventsPerBatch"
                  value={apiSettings.maxEventsPerBatch}
                  onChange={handleApiChange}
                  className="input"
                  min="1"
                  max="1000"
                />
              </div>
              <div>
                <label htmlFor="flushInterval" className="block text-sm font-medium text-gray-700 mb-1">
                  Flush Interval (seconds)
                </label>
                <input
                  type="number"
                  id="flushInterval"
                  name="flushInterval"
                  value={apiSettings.flushInterval}
                  onChange={handleApiChange}
                  className="input"
                  min="5"
                  max="300"
                />
              </div>
            </div>
          </form>
        </div>

        {/* Notification Settings */}
        <div className="card">
          <form onSubmit={handleNotificationsSubmit}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900">Notification Settings</h2>
                <p className="text-sm text-gray-500 mt-1">Configure how and when you receive notifications</p>
              </div>
              <div className="flex items-center">
                {showSuccess.notifications && (
                  <div className="mr-3 flex items-center text-sm text-green-600">
                    <CheckIcon className="h-5 w-5 mr-1" />
                    Saved successfully
                  </div>
                )}
                <button type="submit" className="btn-primary">
                  Save Changes
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="emailNotifications"
                    name="emailNotifications"
                    checked={notificationSettings.emailNotifications}
                    onChange={handleNotificationsChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label htmlFor="emailNotifications" className="ml-2 block text-sm font-medium text-gray-700">
                    Email Notifications
                  </label>
                </div>
                <p className="mt-1 text-xs text-gray-500 ml-6">
                  Receive important alerts and updates via email
                </p>
              </div>
              <div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="slackNotifications"
                    name="slackNotifications"
                    checked={notificationSettings.slackNotifications}
                    onChange={handleNotificationsChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label htmlFor="slackNotifications" className="ml-2 block text-sm font-medium text-gray-700">
                    Slack Notifications
                  </label>
                </div>
                <p className="mt-1 text-xs text-gray-500 ml-6">
                  Receive notifications in your Slack workspace
                </p>
              </div>
              {notificationSettings.slackNotifications && (
                <div className="md:col-span-2">
                  <label htmlFor="slackWebhookUrl" className="block text-sm font-medium text-gray-700 mb-1">
                    Slack Webhook URL
                  </label>
                  <input
                    type="url"
                    id="slackWebhookUrl"
                    name="slackWebhookUrl"
                    value={notificationSettings.slackWebhookUrl}
                    onChange={handleNotificationsChange}
                    className="input"
                    placeholder="https://hooks.slack.com/services/..."
                  />
                </div>
              )}
              <div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="dailyReports"
                    name="dailyReports"
                    checked={notificationSettings.dailyReports}
                    onChange={handleNotificationsChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label htmlFor="dailyReports" className="ml-2 block text-sm font-medium text-gray-700">
                    Daily Reports
                  </label>
                </div>
                <p className="mt-1 text-xs text-gray-500 ml-6">
                  Receive a daily summary of your analytics
                </p>
              </div>
              <div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="weeklyReports"
                    name="weeklyReports"
                    checked={notificationSettings.weeklyReports}
                    onChange={handleNotificationsChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label htmlFor="weeklyReports" className="ml-2 block text-sm font-medium text-gray-700">
                    Weekly Reports
                  </label>
                </div>
                <p className="mt-1 text-xs text-gray-500 ml-6">
                  Receive a weekly summary with insights
                </p>
              </div>
              <div>
                <label htmlFor="alertThreshold" className="block text-sm font-medium text-gray-700 mb-1">
                  Alert Threshold (% change)
                </label>
                <input
                  type="number"
                  id="alertThreshold"
                  name="alertThreshold"
                  value={notificationSettings.alertThreshold}
                  onChange={handleNotificationsChange}
                  className="input"
                  min="1"
                  max="100"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Get alerted when metrics change by this percentage or more
                </p>
              </div>
            </div>
          </form>
        </div>

        {/* Data Retention Settings */}
        <div className="card">
          <form onSubmit={handleDataRetentionSubmit}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900">Data Retention</h2>
                <p className="text-sm text-gray-500 mt-1">Configure how long data is stored and processed</p>
              </div>
              <div className="flex items-center">
                {showSuccess.dataRetention && (
                  <div className="mr-3 flex items-center text-sm text-green-600">
                    <CheckIcon className="h-5 w-5 mr-1" />
                    Saved successfully
                  </div>
                )}
                <button type="submit" className="btn-primary">
                  Save Changes
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="retentionPeriod" className="block text-sm font-medium text-gray-700 mb-1">
                  Data Retention Period (months)
                </label>
                <input
                  type="number"
                  id="retentionPeriod"
                  name="retentionPeriod"
                  value={dataRetentionSettings.retentionPeriod}
                  onChange={handleDataRetentionChange}
                  className="input"
                  min="1"
                  max="60"
                />
                <p className="mt-1 text-xs text-gray-500">
                  How long to keep detailed event data
                </p>
              </div>
              <div>
                <label htmlFor="samplingRate" className="block text-sm font-medium text-gray-700 mb-1">
                  Sampling Rate (%)
                </label>
                <input
                  type="number"
                  id="samplingRate"
                  name="samplingRate"
                  value={dataRetentionSettings.samplingRate}
                  onChange={handleDataRetentionChange}
                  className="input"
                  min="1"
                  max="100"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Percentage of events to process (100% = all events)
                </p>
              </div>
              <div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="autoDeleteOldData"
                    name="autoDeleteOldData"
                    checked={dataRetentionSettings.autoDeleteOldData}
                    onChange={handleDataRetentionChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label htmlFor="autoDeleteOldData" className="ml-2 block text-sm font-medium text-gray-700">
                    Auto-delete Old Data
                  </label>
                </div>
                <p className="mt-1 text-xs text-gray-500 ml-6">
                  Automatically delete data older than the retention period
                </p>
              </div>
              <div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="exportBeforeDelete"
                    name="exportBeforeDelete"
                    checked={dataRetentionSettings.exportBeforeDelete}
                    onChange={handleDataRetentionChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label htmlFor="exportBeforeDelete" className="ml-2 block text-sm font-medium text-gray-700">
                    Export Before Delete
                  </label>
                </div>
                <p className="mt-1 text-xs text-gray-500 ml-6">
                  Export data to cloud storage before deletion
                </p>
              </div>
            </div>
          </form>
        </div>

        {/* Danger Zone */}
        <div className="card border border-red-200 bg-red-50">
          <h2 className="text-lg font-medium text-red-800 mb-4">Danger Zone</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-red-300 rounded-lg bg-white">
              <div>
                <h3 className="font-medium text-gray-900">Reset API Key</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Generate a new API key. The old key will be invalidated immediately.
                </p>
              </div>
              <button className="px-4 py-2 bg-white border border-red-300 rounded-md text-red-700 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                Reset Key
              </button>
            </div>
            <div className="flex items-center justify-between p-4 border border-red-300 rounded-lg bg-white">
              <div>
                <h3 className="font-medium text-gray-900">Delete All Data</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Permanently delete all collected data. This action cannot be undone.
                </p>
              </div>
              <button className="px-4 py-2 bg-white border border-red-300 rounded-md text-red-700 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                Delete Data
              </button>
            </div>
            <div className="flex items-center justify-between p-4 border border-red-300 rounded-lg bg-white">
              <div>
                <h3 className="font-medium text-gray-900">Delete Account</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Permanently delete your account and all associated data.
                </p>
              </div>
              <button className="px-4 py-2 bg-red-600 rounded-md text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;