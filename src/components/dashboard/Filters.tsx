import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { 
  CalendarIcon, 
  Filter, 
  X, 
  RotateCcw,
  Globe,
  Monitor,
  FileText,
  ExternalLink
} from 'lucide-react';
import { format, subDays, startOfDay, endOfDay } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { cn } from '@/lib/utils';

interface FilterState {
  dateRange: DateRange | undefined;
  page: string;
  device: string;
  country: string;
  source: string;
}

const initialFilters: FilterState = {
  dateRange: {
    from: startOfDay(subDays(new Date(), 30)),
    to: endOfDay(new Date())
  },
  page: 'all',
  device: 'all',
  country: 'all',
  source: 'all'
};

const Filters: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.page !== 'all') count++;
    if (filters.device !== 'all') count++;
    if (filters.country !== 'all') count++;
    if (filters.source !== 'all') count++;
    return count;
  };

  const formatDateRange = (dateRange: DateRange | undefined) => {
    if (!dateRange?.from) return 'Select date range';
    if (!dateRange.to) return format(dateRange.from, 'MMM dd, yyyy');
    return `${format(dateRange.from, 'MMM dd')} - ${format(dateRange.to, 'MMM dd, yyyy')}`;
  };

  const quickDateRanges = [
    { label: 'Today', days: 0 },
    { label: 'Last 7 days', days: 7 },
    { label: 'Last 30 days', days: 30 },
    { label: 'Last 90 days', days: 90 },
  ];

  return (
    <Card className="bg-gradient-card border-0 shadow-card mb-6">
      <CardContent className="p-6">
        <div className="flex flex-wrap items-center gap-4">
          {/* Date Range Picker */}
          <div className="flex items-center space-x-2">
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
            <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    'w-80 justify-start text-left font-normal transition-smooth hover:shadow-glow',
                    !filters.dateRange && 'text-muted-foreground'
                  )}
                >
                  {formatDateRange(filters.dateRange)}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <div className="p-4 border-b">
                  <div className="grid grid-cols-2 gap-2">
                    {quickDateRanges.map((range) => (
                      <Button
                        key={range.label}
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newRange = range.days === 0 
                            ? { from: startOfDay(new Date()), to: endOfDay(new Date()) }
                            : { from: startOfDay(subDays(new Date(), range.days)), to: endOfDay(new Date()) };
                          updateFilter('dateRange', newRange);
                          setIsDatePickerOpen(false);
                        }}
                      >
                        {range.label}
                      </Button>
                    ))}
                  </div>
                </div>
                <Calendar
                  mode="range"
                  defaultMonth={filters.dateRange?.from}
                  selected={filters.dateRange}
                  onSelect={(range) => updateFilter('dateRange', range)}
                  numberOfMonths={2}
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Page Filter */}
          <div className="flex items-center space-x-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <Select value={filters.page} onValueChange={(value) => updateFilter('page', value)}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Pages" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pages</SelectItem>
                <SelectItem value="/">Home Page</SelectItem>
                <SelectItem value="/about">About</SelectItem>
                <SelectItem value="/products">Products</SelectItem>
                <SelectItem value="/contact">Contact</SelectItem>
                <SelectItem value="/blog">Blog</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Device Filter */}
          <div className="flex items-center space-x-2">
            <Monitor className="h-4 w-4 text-muted-foreground" />
            <Select value={filters.device} onValueChange={(value) => updateFilter('device', value)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Devices" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Devices</SelectItem>
                <SelectItem value="desktop">Desktop</SelectItem>
                <SelectItem value="mobile">Mobile</SelectItem>
                <SelectItem value="tablet">Tablet</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Country Filter */}
          <div className="flex items-center space-x-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <Select value={filters.country} onValueChange={(value) => updateFilter('country', value)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Countries" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                <SelectItem value="US">United States</SelectItem>
                <SelectItem value="GB">United Kingdom</SelectItem>
                <SelectItem value="DE">Germany</SelectItem>
                <SelectItem value="FR">France</SelectItem>
                <SelectItem value="CA">Canada</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Source Filter */}
          <div className="flex items-center space-x-2">
            <ExternalLink className="h-4 w-4 text-muted-foreground" />
            <Select value={filters.source} onValueChange={(value) => updateFilter('source', value)}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Sources" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sources</SelectItem>
                <SelectItem value="direct">Direct</SelectItem>
                <SelectItem value="google">Google</SelectItem>
                <SelectItem value="social">Social Media</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="referral">Referral</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Active Filters Count & Reset */}
          <div className="flex items-center space-x-2 ml-auto">
            {getActiveFiltersCount() > 0 && (
              <>
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  <Filter className="h-3 w-3 mr-1" />
                  {getActiveFiltersCount()} active
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="h-4 w-4 mr-1" />
                  Reset
                </Button>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Filters;