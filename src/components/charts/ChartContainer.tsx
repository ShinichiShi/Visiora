import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { BarChart3, LineChart, PieChart, AreaChart, MoreHorizontal } from 'lucide-react';

export type ChartType = 'bar' | 'line' | 'pie' | 'area' | 'donut' | 'stacked';

interface ChartContainerProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  currentType: ChartType;
  onTypeChange: (type: ChartType) => void;
  availableTypes?: ChartType[];
}

const chartIcons: Record<ChartType, React.ElementType> = {
  bar: BarChart3,
  line: LineChart,
  pie: PieChart,
  area: AreaChart,
  donut: PieChart,
  stacked: BarChart3,
};

const chartLabels: Record<ChartType, string> = {
  bar: 'Bar Chart',
  line: 'Line Chart',
  pie: 'Pie Chart',
  area: 'Area Chart',
  donut: 'Donut Chart',
  stacked: 'Stacked Chart',
};

const ChartContainer: React.FC<ChartContainerProps> = ({
  title,
  description,
  children,
  currentType,
  onTypeChange,
  availableTypes = ['bar', 'line', 'pie', 'area'],
}) => {
  const CurrentIcon = chartIcons[currentType];

  return (
    <Card className="bg-gradient-card border-0 shadow-card hover:shadow-card-hover transition-smooth">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
          {description && (
            <CardDescription className="text-sm text-muted-foreground">
              {description}
            </CardDescription>
          )}
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {availableTypes.map((type) => {
              const Icon = chartIcons[type];
              return (
                <DropdownMenuItem
                  key={type}
                  onClick={() => onTypeChange(type)}
                  className={`flex items-center ${
                    currentType === type ? 'bg-accent' : ''
                  }`}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {chartLabels[type]}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-80 w-full">
          {children}
        </div>
      </CardContent>
    </Card>
  );
};

export default ChartContainer;