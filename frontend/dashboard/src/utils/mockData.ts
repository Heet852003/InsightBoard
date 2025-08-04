/**
 * Mock data for the InsightBoard dashboard
 * This file provides sample data for development and testing
 */

// Dashboard overview data
export const mockDashboardData = {
  activeUsers: {
    current: 1245,
    previous: 1089,
    change: 14.3
  },
  pageViews: {
    current: 28750,
    previous: 25200,
    change: 14.1
  },
  events: {
    current: 42680,
    previous: 38900,
    change: 9.7
  },
  conversionRate: {
    current: 3.8,
    previous: 3.2,
    change: 18.8
  },
  timeOnSite: {
    current: 185, // seconds
    previous: 162,
    change: 14.2
  },
  topPages: [
    { path: '/products', views: 8750, avgTimeOnPage: 95 },
    { path: '/', views: 6420, avgTimeOnPage: 42 },
    { path: '/pricing', views: 4320, avgTimeOnPage: 78 },
    { path: '/blog', views: 3180, avgTimeOnPage: 120 },
    { path: '/about', views: 2840, avgTimeOnPage: 65 }
  ],
  activityTimeline: [
    { date: '2023-06-01', events: 5840, users: 980 },
    { date: '2023-06-02', events: 5920, users: 1010 },
    { date: '2023-06-03', events: 4780, users: 890 },
    { date: '2023-06-04', events: 4650, users: 870 },
    { date: '2023-06-05', events: 6120, users: 1050 },
    { date: '2023-06-06', events: 6340, users: 1120 },
    { date: '2023-06-07', events: 6580, users: 1180 },
    { date: '2023-06-08', events: 6420, users: 1150 },
    { date: '2023-06-09', events: 6280, users: 1130 },
    { date: '2023-06-10', events: 5840, users: 1020 },
    { date: '2023-06-11', events: 4920, users: 920 },
    { date: '2023-06-12', events: 5120, users: 950 },
    { date: '2023-06-13', events: 5680, users: 1040 },
    { date: '2023-06-14', events: 6240, users: 1120 }
  ]
};

// Events data
export const mockEventsData = {
  events: [
    {
      id: 'evt_123456789',
      type: 'page_view',
      timestamp: '2023-06-14T10:23:45Z',
      userId: 'user_123',
      properties: {
        path: '/products',
        referrer: 'https://google.com',
        title: 'Products | Example Store'
      },
      device: 'desktop',
      browser: 'Chrome',
      os: 'Windows'
    },
    {
      id: 'evt_123456790',
      type: 'button_click',
      timestamp: '2023-06-14T10:24:12Z',
      userId: 'user_123',
      properties: {
        element_id: 'add-to-cart-btn',
        product_id: 'prod_789',
        product_name: 'Wireless Headphones'
      },
      device: 'desktop',
      browser: 'Chrome',
      os: 'Windows'
    },
    {
      id: 'evt_123456791',
      type: 'add_to_cart',
      timestamp: '2023-06-14T10:24:15Z',
      userId: 'user_123',
      properties: {
        product_id: 'prod_789',
        product_name: 'Wireless Headphones',
        price: 99.99,
        currency: 'USD',
        quantity: 1
      },
      device: 'desktop',
      browser: 'Chrome',
      os: 'Windows'
    },
    {
      id: 'evt_123456792',
      type: 'page_view',
      timestamp: '2023-06-14T10:24:45Z',
      userId: 'user_123',
      properties: {
        path: '/cart',
        referrer: '/products',
        title: 'Cart | Example Store'
      },
      device: 'desktop',
      browser: 'Chrome',
      os: 'Windows'
    },
    {
      id: 'evt_123456793',
      type: 'checkout_start',
      timestamp: '2023-06-14T10:25:30Z',
      userId: 'user_123',
      properties: {
        cart_value: 99.99,
        currency: 'USD',
        items_count: 1
      },
      device: 'desktop',
      browser: 'Chrome',
      os: 'Windows'
    },
    {
      id: 'evt_123456794',
      type: 'page_view',
      timestamp: '2023-06-14T09:15:22Z',
      userId: 'user_456',
      properties: {
        path: '/',
        referrer: 'https://facebook.com',
        title: 'Home | Example Store'
      },
      device: 'mobile',
      browser: 'Safari',
      os: 'iOS'
    },
    {
      id: 'evt_123456795',
      type: 'page_view',
      timestamp: '2023-06-14T09:16:45Z',
      userId: 'user_456',
      properties: {
        path: '/products',
        referrer: '/',
        title: 'Products | Example Store'
      },
      device: 'mobile',
      browser: 'Safari',
      os: 'iOS'
    },
    {
      id: 'evt_123456796',
      type: 'search',
      timestamp: '2023-06-14T09:17:12Z',
      userId: 'user_456',
      properties: {
        query: 'bluetooth speaker',
        results_count: 12
      },
      device: 'mobile',
      browser: 'Safari',
      os: 'iOS'
    },
    {
      id: 'evt_123456797',
      type: 'button_click',
      timestamp: '2023-06-14T09:18:30Z',
      userId: 'user_456',
      properties: {
        element_id: 'product-card',
        product_id: 'prod_456',
        product_name: 'Bluetooth Speaker'
      },
      device: 'mobile',
      browser: 'Safari',
      os: 'iOS'
    },
    {
      id: 'evt_123456798',
      type: 'page_view',
      timestamp: '2023-06-14T09:18:35Z',
      userId: 'user_456',
      properties: {
        path: '/products/bluetooth-speaker',
        referrer: '/products',
        title: 'Bluetooth Speaker | Example Store'
      },
      device: 'mobile',
      browser: 'Safari',
      os: 'iOS'
    }
  ],
  eventTypes: [
    'page_view',
    'button_click',
    'add_to_cart',
    'checkout_start',
    'checkout_complete',
    'search',
    'form_submit',
    'video_play',
    'video_complete',
    'file_download'
  ],
  eventStats: {
    totalEvents: 42680,
    uniqueUsers: 1245,
    stats: [
      { date: '2023-06-01', count: 2840 },
      { date: '2023-06-02', count: 2920 },
      { date: '2023-06-03', count: 2480 },
      { date: '2023-06-04', count: 2350 },
      { date: '2023-06-05', count: 3120 },
      { date: '2023-06-06', count: 3340 },
      { date: '2023-06-07', count: 3580 },
      { date: '2023-06-08', count: 3420 },
      { date: '2023-06-09', count: 3280 },
      { date: '2023-06-10', count: 2840 },
      { date: '2023-06-11', count: 2520 },
      { date: '2023-06-12', count: 2720 },
      { date: '2023-06-13', count: 3180 },
      { date: '2023-06-14', count: 3240 }
    ]
  }
};

// Funnels data
export const mockFunnelsData = {
  funnels: [
    {
      id: 'funnel_1',
      name: 'Checkout Funnel',
      description: 'Track user journey from product view to purchase completion',
      createdAt: '2023-05-15T08:30:00Z',
      updatedAt: '2023-06-10T14:45:00Z'
    },
    {
      id: 'funnel_2',
      name: 'Signup Funnel',
      description: 'Track user journey from landing page to account creation',
      createdAt: '2023-05-20T10:15:00Z',
      updatedAt: '2023-06-08T11:30:00Z'
    },
    {
      id: 'funnel_3',
      name: 'Content Engagement Funnel',
      description: 'Track user journey through blog content to newsletter signup',
      createdAt: '2023-05-25T09:45:00Z',
      updatedAt: '2023-06-12T16:20:00Z'
    }
  ],
  funnelDetails: {
    funnel_1: {
      steps: [
        { name: 'Product View', event_type: 'page_view', count: 12500 },
        { name: 'Add to Cart', event_type: 'add_to_cart', count: 4200 },
        { name: 'Checkout Start', event_type: 'checkout_start', count: 2800 },
        { name: 'Shipping Info', event_type: 'form_submit', count: 2100 },
        { name: 'Payment Info', event_type: 'form_submit', count: 1750 },
        { name: 'Purchase Complete', event_type: 'checkout_complete', count: 1450 }
      ],
      conversionRates: [
        { from: 'Product View', to: 'Add to Cart', rate: 33.6 },
        { from: 'Add to Cart', to: 'Checkout Start', rate: 66.7 },
        { from: 'Checkout Start', to: 'Shipping Info', rate: 75.0 },
        { from: 'Shipping Info', to: 'Payment Info', rate: 83.3 },
        { from: 'Payment Info', to: 'Purchase Complete', rate: 82.9 }
      ],
      overallConversion: 11.6,
      previousConversion: 10.2,
      insights: [
        'Highest drop-off occurs between Product View and Add to Cart (66.4%)',
        'Payment Info to Purchase Complete conversion improved by 3.2% from last month',
        'Mobile users have 8.5% lower conversion rate than desktop users'
      ]
    },
    funnel_2: {
      steps: [
        { name: 'Landing Page', event_type: 'page_view', count: 18700 },
        { name: 'Signup Page', event_type: 'page_view', count: 5600 },
        { name: 'Form Start', event_type: 'form_submit', count: 3900 },
        { name: 'Email Verification', event_type: 'form_submit', count: 3100 },
        { name: 'Account Created', event_type: 'signup_complete', count: 2800 }
      ],
      conversionRates: [
        { from: 'Landing Page', to: 'Signup Page', rate: 29.9 },
        { from: 'Signup Page', to: 'Form Start', rate: 69.6 },
        { from: 'Form Start', to: 'Email Verification', rate: 79.5 },
        { from: 'Email Verification', to: 'Account Created', rate: 90.3 }
      ],
      overallConversion: 15.0,
      previousConversion: 13.8,
      insights: [
        'Highest drop-off occurs between Landing Page and Signup Page (70.1%)',
        'Email verification to account creation has excellent conversion (90.3%)',
        'Users from social media have 12.3% higher signup rates than organic search'
      ]
    },
    funnel_3: {
      steps: [
        { name: 'Blog List', event_type: 'page_view', count: 9800 },
        { name: 'Article View', event_type: 'page_view', count: 6200 },
        { name: 'Read 50%', event_type: 'scroll_depth', count: 3700 },
        { name: 'Read 100%', event_type: 'scroll_depth', count: 2100 },
        { name: 'Newsletter Signup', event_type: 'form_submit', count: 850 }
      ],
      conversionRates: [
        { from: 'Blog List', to: 'Article View', rate: 63.3 },
        { from: 'Article View', to: 'Read 50%', rate: 59.7 },
        { from: 'Read 50%', to: 'Read 100%', rate: 56.8 },
        { from: 'Read 100%', to: 'Newsletter Signup', rate: 40.5 }
      ],
      overallConversion: 8.7,
      previousConversion: 7.9,
      insights: [
        'Content engagement drops significantly between 50% and 100% scroll depth',
        'Technical articles have 15.2% higher completion rates than marketing articles',
        'Adding inline newsletter prompts could improve conversion from Read 100% to Signup'
      ]
    }
  }
};

// Heatmaps data
export const mockHeatmapsData = {
  heatmaps: [
    {
      id: 'heatmap_1',
      name: 'Homepage Heatmap',
      url: 'https://example.com/',
      createdAt: '2023-05-18T09:30:00Z',
      updatedAt: '2023-06-14T11:45:00Z',
      totalViews: 8750,
      screenshotUrl: 'https://via.placeholder.com/1200x800'
    },
    {
      id: 'heatmap_2',
      name: 'Product Page Heatmap',
      url: 'https://example.com/products/wireless-headphones',
      createdAt: '2023-05-22T14:15:00Z',
      updatedAt: '2023-06-13T10:30:00Z',
      totalViews: 4320,
      screenshotUrl: 'https://via.placeholder.com/1200x1600'
    },
    {
      id: 'heatmap_3',
      name: 'Checkout Page Heatmap',
      url: 'https://example.com/checkout',
      createdAt: '2023-05-25T11:45:00Z',
      updatedAt: '2023-06-12T15:20:00Z',
      totalViews: 2800,
      screenshotUrl: 'https://via.placeholder.com/1200x1200'
    }
  ],
  heatmapDetails: {
    heatmap_1: {
      stats: {
        totalViews: 8750,
        totalClicks: 12480,
        clickRate: 1.43,
        deviceBreakdown: {
          desktop: 62,
          mobile: 31,
          tablet: 7
        }
      },
      clickData: [
        { x: 150, y: 120, count: 1250 },  // Logo
        { x: 320, y: 120, count: 980 },   // Navigation - Products
        { x: 420, y: 120, count: 750 },   // Navigation - Pricing
        { x: 520, y: 120, count: 620 },   // Navigation - About
        { x: 950, y: 120, count: 1480 },  // Sign In button
        { x: 600, y: 350, count: 2240 },  // Hero CTA button
        { x: 300, y: 580, count: 890 },   // Feature 1
        { x: 600, y: 580, count: 760 },   // Feature 2
        { x: 900, y: 580, count: 680 },   // Feature 3
        { x: 600, y: 820, count: 1180 },  // Secondary CTA
        { x: 250, y: 950, count: 420 },   // Testimonial 1
        { x: 600, y: 950, count: 380 },   // Testimonial 2
        { x: 950, y: 950, count: 350 },   // Testimonial 3
        { x: 600, y: 1150, count: 500 }   // Footer signup form
      ],
      insights: [
        'The hero CTA button receives the most clicks (18% of total)',
        'Navigation bar accounts for 27% of all clicks',
        'Mobile users are 35% less likely to scroll below the fold',
        'Footer elements receive minimal engagement (4% of clicks)'
      ]
    },
    heatmap_2: {
      stats: {
        totalViews: 4320,
        totalClicks: 7850,
        clickRate: 1.82,
        deviceBreakdown: {
          desktop: 58,
          mobile: 36,
          tablet: 6
        }
      },
      clickData: [
        { x: 150, y: 120, count: 620 },   // Logo
        { x: 950, y: 120, count: 480 },   // Cart icon
        { x: 400, y: 350, count: 1280 },  // Product image
        { x: 800, y: 320, count: 980 },   // Product title
        { x: 800, y: 380, count: 850 },   // Price
        { x: 800, y: 450, count: 1640 },  // Add to cart button
        { x: 700, y: 520, count: 420 },   // Color option 1
        { x: 780, y: 520, count: 380 },   // Color option 2
        { x: 860, y: 520, count: 290 },   // Color option 3
        { x: 800, y: 620, count: 310 },   // Reviews tab
        { x: 400, y: 780, count: 280 },   // Related product 1
        { x: 600, y: 780, count: 210 },   // Related product 2
        { x: 800, y: 780, count: 110 }    // Related product 3
      ],
      insights: [
        'Add to cart button receives 21% of all clicks',
        'Product image gets significant attention (16% of clicks)',
        'Related products section has low engagement (7.6% of clicks)',
        'Mobile users interact with color options 28% less than desktop users'
      ]
    },
    heatmap_3: {
      stats: {
        totalViews: 2800,
        totalClicks: 6240,
        clickRate: 2.23,
        deviceBreakdown: {
          desktop: 72,
          mobile: 24,
          tablet: 4
        }
      },
      clickData: [
        { x: 150, y: 120, count: 380 },   // Logo
        { x: 400, y: 250, count: 420 },   // Shipping address form
        { x: 400, y: 320, count: 580 },   // Address line 1
        { x: 400, y: 380, count: 320 },   // Address line 2
        { x: 300, y: 440, count: 480 },   // City
        { x: 500, y: 440, count: 420 },   // State
        { x: 700, y: 440, count: 390 },   // Zip
        { x: 400, y: 550, count: 840 },   // Continue to payment button
        { x: 800, y: 250, count: 380 },   // Order summary
        { x: 800, y: 350, count: 280 },   // Promo code field
        { x: 900, y: 350, count: 620 },   // Apply button
        { x: 800, y: 450, count: 320 },   // Subtotal
        { x: 800, y: 500, count: 290 },   // Shipping
        { x: 800, y: 550, count: 520 }    // Total
      ],
      insights: [
        'Continue to payment button receives 13.5% of all clicks',
        'Address form fields account for 35% of interactions',
        'Promo code application has high engagement (10% of clicks)',
        'Desktop users complete checkout 18% more often than mobile users'
      ]
    }
  }
};

// Custom dashboards data
export const mockCustomDashboardsData = {
  dashboards: [
    {
      id: 'dashboard_1',
      name: 'Marketing Overview',
      description: 'Key metrics for marketing team',
      createdAt: '2023-05-10T08:30:00Z',
      updatedAt: '2023-06-14T11:45:00Z'
    },
    {
      id: 'dashboard_2',
      name: 'Product Performance',
      description: 'Product engagement and conversion metrics',
      createdAt: '2023-05-15T10:15:00Z',
      updatedAt: '2023-06-12T14:30:00Z'
    },
    {
      id: 'dashboard_3',
      name: 'User Acquisition',
      description: 'User growth and acquisition channel metrics',
      createdAt: '2023-05-20T09:45:00Z',
      updatedAt: '2023-06-13T16:20:00Z'
    }
  ],
  dashboardDetails: {
    dashboard_1: {
      widgets: [
        {
          id: 'widget_1_1',
          name: 'Traffic by Source',
          type: 'pie',
          size: 'medium',
          position: { x: 0, y: 0 },
          data: {
            labels: ['Organic Search', 'Direct', 'Social', 'Referral', 'Email', 'Paid Search'],
            datasets: [{
              data: [35, 25, 15, 12, 8, 5],
              backgroundColor: [
                '#4F46E5', '#7C3AED', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'
              ]
            }]
          }
        },
        {
          id: 'widget_1_2',
          name: 'Conversion Rate by Channel',
          type: 'bar',
          size: 'medium',
          position: { x: 1, y: 0 },
          data: {
            labels: ['Email', 'Paid Search', 'Organic Search', 'Direct', 'Social', 'Referral'],
            datasets: [{
              label: 'Conversion Rate (%)',
              data: [5.2, 4.8, 3.9, 3.5, 2.8, 2.2],
              backgroundColor: '#4F46E5'
            }]
          }
        },
        {
          id: 'widget_1_3',
          name: 'Campaign Performance',
          type: 'line',
          size: 'large',
          position: { x: 0, y: 1 },
          data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [
              {
                label: 'Summer Sale',
                data: [1200, 1900, 3000, 5000, 4000, 3500],
                borderColor: '#4F46E5',
                backgroundColor: 'rgba(79, 70, 229, 0.1)'
              },
              {
                label: 'New Product Launch',
                data: [800, 1200, 1800, 2500, 3200, 3800],
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)'
              },
              {
                label: 'Brand Awareness',
                data: [500, 800, 1200, 1800, 2200, 2600],
                borderColor: '#F59E0B',
                backgroundColor: 'rgba(245, 158, 11, 0.1)'
              }
            ]
          }
        },
        {
          id: 'widget_1_4',
          name: 'Key Metrics',
          type: 'stats',
          size: 'small',
          position: { x: 0, y: 2 },
          data: {
            stats: [
              { label: 'Total Visitors', value: 28750, change: 14.1 },
              { label: 'Conversion Rate', value: 3.8, change: 18.8, isPercentage: true },
              { label: 'Avg. Order Value', value: 68.5, change: 7.2, isCurrency: true },
              { label: 'Cost per Acquisition', value: 22.4, change: -5.8, isCurrency: true }
            ]
          }
        },
        {
          id: 'widget_1_5',
          name: 'Top Landing Pages',
          type: 'table',
          size: 'medium',
          position: { x: 1, y: 2 },
          data: {
            headers: ['Page', 'Visitors', 'Bounce Rate', 'Conv. Rate'],
            rows: [
              ['/products', '8,750', '32%', '4.2%'],
              ['/', '6,420', '28%', '3.8%'],
              ['/summer-sale', '4,850', '25%', '5.6%'],
              ['/product/headphones', '3,920', '34%', '4.8%'],
              ['/blog/top-10-tips', '2,840', '45%', '2.2%']
            ]
          }
        }
      ]
    },
    dashboard_2: {
      widgets: [
        {
          id: 'widget_2_1',
          name: 'Product Views vs. Purchases',
          type: 'bar',
          size: 'large',
          position: { x: 0, y: 0 },
          data: {
            labels: ['Wireless Headphones', 'Bluetooth Speaker', 'Smartwatch', 'Fitness Tracker', 'Wireless Earbuds'],
            datasets: [
              {
                label: 'Views',
                data: [12500, 8700, 7600, 6800, 9200],
                backgroundColor: '#4F46E5'
              },
              {
                label: 'Purchases',
                data: [1450, 980, 820, 720, 1050],
                backgroundColor: '#10B981'
              }
            ]
          }
        },
        {
          id: 'widget_2_2',
          name: 'Conversion Rate by Product',
          type: 'doughnut',
          size: 'medium',
          position: { x: 0, y: 1 },
          data: {
            labels: ['Wireless Headphones', 'Bluetooth Speaker', 'Smartwatch', 'Fitness Tracker', 'Wireless Earbuds'],
            datasets: [{
              data: [11.6, 11.3, 10.8, 10.6, 11.4],
              backgroundColor: [
                '#4F46E5', '#7C3AED', '#EC4899', '#F59E0B', '#10B981'
              ]
            }]
          }
        },
        {
          id: 'widget_2_3',
          name: 'Product Performance Metrics',
          type: 'stats',
          size: 'medium',
          position: { x: 1, y: 1 },
          data: {
            stats: [
              { label: 'Avg. Time on Product Pages', value: 95, change: 12.5, suffix: 'sec' },
              { label: 'Add to Cart Rate', value: 22.5, change: 8.2, isPercentage: true },
              { label: 'Cart Abandonment', value: 68.2, change: -3.5, isPercentage: true },
              { label: 'Repeat Purchase Rate', value: 28.4, change: 5.8, isPercentage: true }
            ]
          }
        },
        {
          id: 'widget_2_4',
          name: 'Product Revenue Trend',
          type: 'line',
          size: 'large',
          position: { x: 0, y: 2 },
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
              {
                label: 'Wireless Headphones',
                data: [42000, 45000, 50000, 49000, 60000, 58000],
                borderColor: '#4F46E5',
                backgroundColor: 'rgba(79, 70, 229, 0.1)'
              },
              {
                label: 'Bluetooth Speaker',
                data: [30000, 32000, 35000, 38000, 40000, 42000],
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)'
              },
              {
                label: 'Wireless Earbuds',
                data: [35000, 38000, 40000, 45000, 48000, 52000],
                borderColor: '#F59E0B',
                backgroundColor: 'rgba(245, 158, 11, 0.1)'
              }
            ]
          }
        }
      ]
    },
    dashboard_3: {
      widgets: [
        {
          id: 'widget_3_1',
          name: 'User Growth',
          type: 'line',
          size: 'large',
          position: { x: 0, y: 0 },
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
              {
                label: 'New Users',
                data: [1200, 1350, 1500, 1650, 1800, 2100],
                borderColor: '#4F46E5',
                backgroundColor: 'rgba(79, 70, 229, 0.1)'
              },
              {
                label: 'Active Users',
                data: [5800, 6200, 6800, 7500, 8200, 9500],
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)'
              }
            ]
          }
        },
        {
          id: 'widget_3_2',
          name: 'Acquisition Channels',
          type: 'pie',
          size: 'medium',
          position: { x: 0, y: 1 },
          data: {
            labels: ['Organic Search', 'Paid Search', 'Social Media', 'Referral', 'Direct', 'Email'],
            datasets: [{
              data: [32, 18, 21, 12, 10, 7],
              backgroundColor: [
                '#4F46E5', '#7C3AED', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'
              ]
            }]
          }
        },
        {
          id: 'widget_3_3',
          name: 'User Retention',
          type: 'bar',
          size: 'medium',
          position: { x: 1, y: 1 },
          data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [{
              label: 'Retention Rate (%)',
              data: [100, 45, 32, 28, 25, 22],
              backgroundColor: '#4F46E5'
            }]
          }
        },
        {
          id: 'widget_3_4',
          name: 'Acquisition Metrics',
          type: 'stats',
          size: 'medium',
          position: { x: 1, y: 0 },
          data: {
            stats: [
              { label: 'New Users (MTD)', value: 2100, change: 16.7 },
              { label: 'Cost per Acquisition', value: 22.4, change: -5.8, isCurrency: true },
              { label: 'Signup Conversion', value: 3.8, change: 12.5, isPercentage: true },
              { label: 'Avg. Onboarding Time', value: 2.5, change: -8.2, suffix: 'min' }
            ]
          }
        },
        {
          id: 'widget_3_5',
          name: 'Top Referral Sources',
          type: 'table',
          size: 'large',
          position: { x: 0, y: 2 },
          data: {
            headers: ['Source', 'Users', 'Bounce Rate', 'Conv. Rate', 'Avg. Session'],
            rows: [
              ['github.com', '1,240', '32%', '4.8%', '3:12'],
              ['stackoverflow.com', '980', '28%', '5.2%', '4:05'],
              ['dev.to', '840', '35%', '3.9%', '2:45'],
              ['medium.com', '720', '40%', '3.2%', '2:30'],
              ['producthunt.com', '680', '25%', '6.5%', '3:50']
            ]
          }
        }
      ]
    }
  }
};

// Settings data
export const mockSettingsData = {
  general: {
    companyName: 'Example Company',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    language: 'en-US'
  },
  api: {
    apiKey: 'ib_sk_12345678901234567890',
    endpointUrl: 'https://api.insightboard.io/v1',
    maxRequestsPerMinute: 100,
    webhookUrl: 'https://example.com/webhooks/insightboard'
  },
  notifications: {
    email: true,
    slack: true,
    slackWebhookUrl: 'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
    dailyReports: true,
    weeklyReports: true,
    alertThresholds: {
      trafficDrop: 20,
      conversionDrop: 15,
      errorRate: 5
    }
  },
  dataRetention: {
    eventDataRetention: 90, // days
    sessionDataRetention: 90, // days
    heatmapDataRetention: 180, // days
    automaticDeletion: true
  }
};