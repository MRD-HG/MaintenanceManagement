import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Wrench,
  Calendar,
  Settings,
  BarChart3,
  Users,
  Package,
  FileText,
  AlertTriangle,
  Cog,
  Building,
  UserCheck,
  Workflow,
  DollarSign,
  TrendingUp,
  Activity,
  ShoppingCart,
  Zap,
  HardHat,
  Briefcase,
  ClipboardList,
  MapPin
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard',
  },
  {
    title: 'Maintenance',
    icon: Wrench,
    children: [
      { title: 'Preventive', href: '/maintenance/preventive' },
      { title: 'Corrective', href: '/maintenance/corrective' },
      { title: 'Intervention Requests', href: '/maintenance/requests' },
    ],
  },
  {
    title: 'Equipment',
    icon: Package,
    children: [
      { title: 'Equipment List', href: '/equipment' },
      { title: 'Categories', href: '/equipment/categories' },
      { title: 'Organs', href: '/equipment/organs' },
      { title: 'Locations', href: '/equipment/locations' },
    ],
  },
  {
    title: 'Planning',
    icon: Calendar,
    children: [
      { title: 'Calendar', href: '/planning/calendar' },
      { title: 'Schedule', href: '/planning/schedule' },
    ],
  },
  {
    title: 'Resources',
    icon: Users,
    children: [
      { title: 'Teams', href: '/resources/teams' },
      { title: 'Staff', href: '/resources/staff' },
      { title: 'Subcontractors', href: '/resources/subcontractors' },
      { title: 'Workstations', href: '/resources/workstations' },
    ],
  },
  {
    title: 'Stock',
    icon: ShoppingCart,
    children: [
      { title: 'Spare Parts', href: '/stock/spare-parts' },
      { title: 'Stock Movements', href: '/stock/movements' },
      { title: 'Out of Stock', href: '/stock/rupture' },
    ],
  },
  {
    title: 'Reports',
    icon: FileText,
    children: [
      { title: 'Interventions', href: '/reports/interventions' },
      { title: 'Costs', href: '/reports/costs' },
      { title: 'Statistics', href: '/reports/statistics' },
      { title: 'KPIs', href: '/reports/kpis' },
    ],
  },
  {
    title: 'Master Data',
    icon: Settings,
    children: [
      { title: 'Breakdown Causes', href: '/master-data/breakdown-causes' },
      { title: 'Triggers', href: '/master-data/triggers' },
      { title: 'Workflows', href: '/master-data/workflows' },
      { title: 'Projects', href: '/master-data/projects' },
      { title: 'Budgets', href: '/master-data/budgets' },
    ],
  },
];

const SidebarItem = ({ item, level = 0 }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(false);
  
  const isActive = item.href ? location.pathname === item.href : false;
  const hasActiveChild = item.children?.some(child => location.pathname === child.href);
  
  React.useEffect(() => {
    if (hasActiveChild) {
      setIsOpen(true);
    }
  }, [hasActiveChild]);

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors',
            'hover:bg-accent hover:text-accent-foreground',
            hasActiveChild && 'bg-accent text-accent-foreground',
            level > 0 && 'ml-4'
          )}
        >
          <div className="flex items-center">
            <item.icon className="mr-2 h-4 w-4" />
            {item.title}
          </div>
          <div className={cn('transition-transform', isOpen && 'rotate-90')}>
            ▶
          </div>
        </button>
        {isOpen && (
          <div className="mt-1 space-y-1">
            {item.children.map((child, index) => (
              <SidebarItem key={index} item={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      to={item.href}
      className={cn(
        'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
        'hover:bg-accent hover:text-accent-foreground',
        isActive && 'bg-primary text-primary-foreground',
        level > 0 && 'ml-6'
      )}
    >
      {item.icon && <item.icon className="mr-2 h-4 w-4" />}
      {item.title}
    </Link>
  );
};

export const Sidebar = ({ className }) => {
  return (
    <div className={cn('pb-12 w-64', className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            Maintenance System
          </h2>
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <SidebarItem key={index} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

