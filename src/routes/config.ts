import {
  LayoutDashboard,
  Map,
  AlertTriangle,
  Bot,
  PlaySquare,
  Home,
  Package,
  BarChart3,
  Settings,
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
    id: 'live-map',
    label: 'Live Map',
    path: '/live-map',
    icon: Map,
  },
  {
    id: 'incidents',
    label: 'Incidents',
    path: '/incidents',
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
    id: 'shelters',
    label: 'Shelters',
    path: '/shelters',
    icon: Home,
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
