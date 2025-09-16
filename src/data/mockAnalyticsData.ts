export interface PageViewData {
  date: string;
  views: number;
  sessions: number;
}

export interface TopPage {
  page: string;
  views: number;
  change: number;
}

export interface SessionData {
  date: string;
  sessions: number;
  newUsers: number;
  returningUsers: number;
}

export interface TrafficSource {
  source: string;
  visitors: number;
  percentage: number;
  color: string;
}

export interface DeviceData {
  device: string;
  users: number;
  percentage: number;
  color: string;
}

export interface BrowserData {
  browser: string;
  users: number;
  percentage: number;
  color: string;
}

export interface GeographyData {
  country: string;
  code: string;
  users: number;
  lat: number;
  lng: number;
}

// Generate mock data for the last 30 days
const generateDateRange = (days: number): string[] => {
  const dates: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }
  return dates;
};

// Page Views Data (Last 30 days)
export const pageViewsData: PageViewData[] = generateDateRange(30).map((date, index) => ({
  date,
  views: Math.floor(Math.random() * 2000) + 3000 + (index * 10), // Trending upward
  sessions: Math.floor(Math.random() * 800) + 1200 + (index * 5),
}));

// Top Pages
export const topPagesData: TopPage[] = [
  { page: '/', views: 45632, change: 12.5 },
  { page: '/products', views: 23456, change: 8.2 },
  { page: '/about', views: 15234, change: -2.1 },
  { page: '/contact', views: 9876, change: 15.7 },
  { page: '/blog', views: 7543, change: 5.3 },
  { page: '/pricing', views: 6234, change: 22.1 },
  { page: '/support', views: 4532, change: -5.2 },
];

// Sessions Data (New vs Returning Users)
export const sessionsData: SessionData[] = generateDateRange(30).map((date, index) => {
  const totalSessions = Math.floor(Math.random() * 800) + 1200 + (index * 5);
  const newUsers = Math.floor(totalSessions * (0.3 + Math.random() * 0.2)); // 30-50% new users
  const returningUsers = totalSessions - newUsers;
  
  return {
    date,
    sessions: totalSessions,
    newUsers,
    returningUsers,
  };
});

// Traffic Sources
export const trafficSourcesData: TrafficSource[] = [
  { source: 'Direct', visitors: 45632, percentage: 35.2, color: 'hsl(var(--chart-1))' },
  { source: 'Google Search', visitors: 32156, percentage: 24.8, color: 'hsl(var(--chart-2))' },
  { source: 'Social Media', visitors: 23543, percentage: 18.1, color: 'hsl(var(--chart-3))' },
  { source: 'Email Marketing', visitors: 15234, percentage: 11.7, color: 'hsl(var(--chart-4))' },
  { source: 'Referral Sites', visitors: 9876, percentage: 7.6, color: 'hsl(var(--chart-5))' },
  { source: 'Other', visitors: 3456, percentage: 2.6, color: 'hsl(var(--chart-6))' },
];

// Device Data
export const devicesData: DeviceData[] = [
  { device: 'Desktop', users: 67543, percentage: 52.1, color: 'hsl(var(--chart-1))' },
  { device: 'Mobile', users: 45632, percentage: 35.2, color: 'hsl(var(--chart-2))' },
  { device: 'Tablet', users: 16432, percentage: 12.7, color: 'hsl(var(--chart-3))' },
];

// Browser Data
export const browsersData: BrowserData[] = [
  { browser: 'Chrome', users: 78543, percentage: 60.5, color: 'hsl(var(--chart-1))' },
  { browser: 'Safari', users: 23456, percentage: 18.1, color: 'hsl(var(--chart-2))' },
  { browser: 'Firefox', users: 15234, percentage: 11.7, color: 'hsl(var(--chart-3))' },
  { browser: 'Edge', users: 8765, percentage: 6.8, color: 'hsl(var(--chart-4))' },
  { browser: 'Other', users: 3654, percentage: 2.9, color: 'hsl(var(--chart-5))' },
];

// Geography Data (Top Countries)
export const geographyData: GeographyData[] = [
  { country: 'United States', code: 'US', users: 45632, lat: 39.8283, lng: -98.5795 },
  { country: 'United Kingdom', code: 'GB', users: 23456, lat: 55.3781, lng: -3.4360 },
  { country: 'Germany', code: 'DE', users: 18765, lat: 51.1657, lng: 10.4515 },
  { country: 'France', code: 'FR', users: 15234, lat: 46.2276, lng: 2.2137 },
  { country: 'Canada', code: 'CA', users: 12543, lat: 56.1304, lng: -106.3468 },
  { country: 'Australia', code: 'AU', users: 9876, lat: -25.2744, lng: 133.7751 },
  { country: 'Japan', code: 'JP', users: 8765, lat: 36.2048, lng: 138.2529 },
  { country: 'Brazil', code: 'BR', users: 7654, lat: -14.2350, lng: -51.9253 },
  { country: 'India', code: 'IN', users: 6543, lat: 20.5937, lng: 78.9629 },
  { country: 'Spain', code: 'ES', users: 5432, lat: 40.4637, lng: -3.7492 },
];

// Hourly data for real-time charts
export const hourlyData = Array.from({ length: 24 }, (_, hour) => ({
  hour: `${hour.toString().padStart(2, '0')}:00`,
  activeUsers: Math.floor(Math.random() * 500) + 100,
  pageViews: Math.floor(Math.random() * 1200) + 300,
}));