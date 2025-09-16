import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import KPICards from '@/components/dashboard/KPICards';
import Filters from '@/components/dashboard/Filters';
import PageViewsChart from '@/components/charts/PageViewsChart';
import TrafficSourcesChart from '@/components/charts/TrafficSourcesChart';
import UserTypeChart from '@/components/charts/UserTypeChart';
import DevicesChart from '@/components/charts/DevicesChart';
import BrowsersChart from '@/components/charts/BrowsersChart';

const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Filters */}
        <Filters />

        {/* KPI Cards */}
        <KPICards />

        {/* Charts Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Page Views Chart */}
          <PageViewsChart />

          {/* Traffic Sources Chart */}
          <TrafficSourcesChart />

          {/* User Type Chart */}
          <UserTypeChart />

          {/* Devices Chart */}
          <DevicesChart />

          {/* Browsers Chart */}
          <BrowsersChart />

          {/* Geography placeholder for now */}
          <div className="bg-gradient-card border-0 shadow-card rounded-lg p-6 flex items-center justify-center">
            <div className="text-center space-y-2">
              <div className="text-2xl">🗺️</div>
              <h3 className="font-semibold text-foreground">Geography Map</h3>
              <p className="text-sm text-muted-foreground">Interactive world map coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;