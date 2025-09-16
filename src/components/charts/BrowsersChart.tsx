import React, { useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import ChartContainer, { ChartType } from './ChartContainer';
import { browsersData } from '@/data/mockAnalyticsData';

const BrowsersChart: React.FC = () => {
  const [chartType, setChartType] = useState<ChartType>('pie');

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-card border border-border rounded-lg shadow-lg p-3">
          <p className="font-medium text-card-foreground mb-1">
            {data.payload?.browser || data.name}
          </p>
          <p className="text-sm text-muted-foreground">
            Users: {(data.payload?.users || data.value)?.toLocaleString()}
          </p>
          <p className="text-sm text-muted-foreground">
            {(data.payload?.percentage || 0).toFixed(1)}% of total
          </p>
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (chartType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={browsersData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis 
                type="category" 
                dataKey="browser" 
                stroke="hsl(var(--muted-foreground))" 
                fontSize={12}
                width={80}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="users" 
                fill="hsl(var(--chart-3))" 
                radius={[0, 4, 4, 0]}
                name="Users"
              />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'donut':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={browsersData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="users"
              >
                {browsersData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value, entry: any) => (
                  <span style={{ color: entry.color }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        );

      default: // pie
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={browsersData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                paddingAngle={2}
                dataKey="users"
              >
                {browsersData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value, entry: any) => (
                  <span style={{ color: entry.color }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <ChartContainer
      title="Browser Usage"
      description="Distribution of users across different web browsers"
      currentType={chartType}
      onTypeChange={setChartType}
      availableTypes={['pie', 'donut', 'bar']}
    >
      {renderChart()}
    </ChartContainer>
  );
};

export default BrowsersChart;