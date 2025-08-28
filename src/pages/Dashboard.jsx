import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Package, 
  ClipboardList, 
  Wrench, 
  Briefcase, 
  Shield, 
  Calendar,
  Workflow,
  DollarSign,
  PiggyBank,
  BarChart3,
  Activity,
  TrendingUp,
  AlertTriangle,
  Zap,
  Users,
  HardHat,
  FileText
} from 'lucide-react';
import { apiService } from '@/lib/api';

const iconMap = {
  equipment: Package,
  requests: ClipboardList,
  corrective: Wrench,
  projects: Briefcase,
  preventive: Shield,
  planning: Calendar,
  workflow: Workflow,
  cost: DollarSign,
  budgets: PiggyBank,
  statistics: BarChart3,
  operational: Activity,
  kpis: TrendingUp,
  stock: AlertTriangle,
  triggers: Zap,
  teams: Users,
  staff: HardHat,
  resources: Users,
  report: FileText
};

export const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const data = await apiService.getDashboardSummary();
      setDashboardData(data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome to your maintenance management system
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const summaryCards = dashboardData?.summary_cards || [];
  const currentInterventions = dashboardData?.current_interventions || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your maintenance management system
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card, index) => {
          const IconComponent = iconMap[card.type] || Package;
          return (
            <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between space-y-0 pb-2">
                  <div className="text-sm font-medium text-muted-foreground">
                    {card.title}
                  </div>
                  <IconComponent className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-2xl font-bold">
                  {typeof card.count === 'number' ? card.count.toLocaleString() : card.count}
                </div>
                <Button variant="ghost" size="sm" className="mt-2 h-6 text-xs">
                  View details
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Current Interventions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current Interventions</CardTitle>
            <CardDescription>
              Interventions currently in progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            {currentInterventions.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No interventions in progress
              </p>
            ) : (
              <div className="space-y-4">
                {currentInterventions.map((intervention) => (
                  <div key={intervention.id} className="flex items-center justify-between space-x-4">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {intervention.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {intervention.equipment} • {intervention.assignee}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={intervention.progress} className="w-20" />
                      <Badge variant={intervention.status === 'in_progress' ? 'default' : 'secondary'}>
                        {intervention.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and shortcuts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              <ClipboardList className="mr-2 h-4 w-4" />
              Create Intervention Request
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Shield className="mr-2 h-4 w-4" />
              Schedule Preventive Maintenance
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Wrench className="mr-2 h-4 w-4" />
              Report Equipment Issue
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              View Planning Calendar
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Latest updates and changes in the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="space-y-1">
                <p className="text-sm font-medium">
                  Preventive maintenance completed on Equipment A-001
                </p>
                <p className="text-xs text-muted-foreground">
                  2 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="space-y-1">
                <p className="text-sm font-medium">
                  New intervention request submitted for Equipment B-002
                </p>
                <p className="text-xs text-muted-foreground">
                  4 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="space-y-1">
                <p className="text-sm font-medium">
                  Stock alert: Spare part SP-123 running low
                </p>
                <p className="text-xs text-muted-foreground">
                  6 hours ago
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

