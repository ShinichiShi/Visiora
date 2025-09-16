import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Eye, 
  Clock, 
  UserCheck,
  Info
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface KPIData {
  title: string;
  value: string;
  change: number;
  trend: 'up' | 'down';
  icon: React.ElementType;
  color: string;
  description: string;
}

const kpiData: KPIData[] = [
  {
    title: 'Total Page Views',
    value: '127,834',
    change: 12.5,
    trend: 'up',
    icon: Eye,
    color: 'text-chart-1',
    description: 'Total number of pages viewed on your website, including repeated views of the same page'
  },
  {
    title: 'Unique Sessions',
    value: '23,456',
    change: 8.2,
    trend: 'up',
    icon: Users,
    color: 'text-chart-2',
    description: 'Number of unique user sessions, counted from first interaction until 30 minutes of inactivity'
  },
  {
    title: 'Avg Session Duration',
    value: '3m 42s',
    change: -2.1,
    trend: 'down',
    icon: Clock,
    color: 'text-chart-3',
    description: 'Average time users spend on your website during a single session'
  },
  {
    title: 'Active Users Now',
    value: '1,243',
    change: 15.7,
    trend: 'up',
    icon: UserCheck,
    color: 'text-chart-4',
    description: 'Number of users currently active on your website in real-time'
  }
];

const KPICards: React.FC = () => {
  return (
    <TooltipProvider>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const isPositive = kpi.trend === 'up';
          const TrendIcon = isPositive ? TrendingUp : TrendingDown;
          
          return (
            <Card 
              key={index} 
              className="bg-gradient-card border-0 shadow-card hover:shadow-card-hover transition-smooth cursor-pointer group"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex items-center space-x-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {kpi.title}
                  </CardTitle>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-3 w-3 text-muted-foreground hover:text-foreground transition-smooth" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs text-xs">{kpi.description}</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Icon className={`h-5 w-5 ${kpi.color} group-hover:scale-110 transition-smooth`} />
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-foreground">{kpi.value}</div>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant={isPositive ? "default" : "destructive"}
                      className={`text-xs ${
                        isPositive 
                          ? 'bg-success/10 text-success hover:bg-success/20' 
                          : 'bg-destructive/10 text-destructive hover:bg-destructive/20'
                      } border-0`}
                    >
                      <TrendIcon className="h-3 w-3 mr-1" />
                      {Math.abs(kpi.change)}%
                    </Badge>
                    <span className="text-xs text-muted-foreground">vs last period</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </TooltipProvider>
  );
};

export default KPICards;