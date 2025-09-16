import React from 'react';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp, Shield, Zap } from 'lucide-react';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-dashboard">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center space-y-8">
            {/* Logo and Title */}
            <div className="flex items-center justify-center space-x-3 mb-8">
              <div className="p-3 bg-gradient-primary rounded-xl">
                <BarChart3 className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-foreground">Analytics Pro</h1>
            </div>

            {/* Hero Content */}
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-5xl font-bold text-foreground leading-tight">
                Powerful Web Analytics
                <br />
                <span className="bg-gradient-primary bg-clip-text text-transparent">Made Simple</span>
              </h2>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive analytics dashboard with real-time insights, beautiful visualizations, 
                and advanced filtering to help you understand your website's performance.
              </p>

              {/* CTA Buttons */}
              <div className="flex items-center justify-center space-x-4 pt-8">
                <Button 
                  asChild
                  size="lg" 
                  className="bg-gradient-primary hover:shadow-glow transition-smooth px-8 py-6 text-lg"
                >
                  <a href="/login">View Dashboard</a>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="px-8 py-6 text-lg border-border hover:bg-accent transition-smooth"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-gradient-card border-0 shadow-card hover:shadow-card-hover transition-smooth">
              <CardHeader>
                <div className="p-2 bg-gradient-primary rounded-lg w-fit mb-4">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <CardTitle>Real-time Analytics</CardTitle>
                <CardDescription>
                  Monitor your website traffic and user behavior in real-time with live updates.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gradient-card border-0 shadow-card hover:shadow-card-hover transition-smooth">
              <CardHeader>
                <div className="p-2 bg-gradient-primary rounded-lg w-fit mb-4">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <CardTitle>Secure & Private</CardTitle>
                <CardDescription>
                  Enterprise-grade security with JWT authentication and data protection.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gradient-card border-0 shadow-card hover:shadow-card-hover transition-smooth">
              <CardHeader>
                <div className="p-2 bg-gradient-primary rounded-lg w-fit mb-4">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <CardTitle>Fast & Responsive</CardTitle>
                <CardDescription>
                  Lightning-fast dashboard with responsive design that works on any device.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
