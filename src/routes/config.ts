import {
  LayoutDashboard,
  Megaphone,
  Map,
  AlertTriangle,
  Bot,
  PlaySquare,
  Package,
  BarChart3,
  Settings,
  Boxes,
  type LucideIcon,
} from 'lucide-react';

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: LucideIcon;
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    id: 'citizen-dashboard',
    label: 'Citizen Portal',
    path: '/citizen-dashboard',
    icon: Megaphone,
  },
  {
    id: 'live-map',
    label: 'Live Map',
    path: '/live-map',
    icon: Map,
  },
  {
    id: 'case-management',
    label: 'Case Management',
    path: '/case-management',
    icon: AlertTriangle,
  },
  {
    id: 'ai-commander',
    label: 'AI Commander',
    path: '/ai-commander',
    icon: Bot,
  },
  {
    id: 'simulation',
    label: 'Simulation',
    path: '/simulation',
    icon: PlaySquare,
  },
  {
    id: 'operational-assets',
    label: 'Operational Assets',
    path: '/operational-assets',
    icon: Boxes,
  },
  {
    id: 'resources',
    label: 'Resources',
    path: '/resources',
    icon: Package,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    path: '/analytics',
    icon: BarChart3,
  },
  {
    id: 'settings',
    label: 'Settings',
    path: '/settings',
    icon: Settings,
  },
];
