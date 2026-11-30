import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  Calendar, ChartColumn, FileText, Handshake, LayoutDashboard,
  LucideAngularModule, Send, Settings, Target, UserCog, Users, Menu,
  PanelLeftClose
} from 'lucide-angular';
import { AuthService, Role } from '../../core/auth/auth.service';

interface NavItem {
  path: string;
  label: string;
  icon: any;
  roles?: Role[]; // missing = everyone
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  auth = inject(AuthService);
  sidebarCollapsed = signal(false);
  Menu = Menu;
  PanelLeftClose = PanelLeftClose;
  Users = Users;

  toggleSidebar() {
    this.sidebarCollapsed.update(value => !value);
  }

  private allGroups: NavGroup[] = [
    {
      title: 'Main',
      items: [{ path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard }],
    },
    {
      title: 'Sales',
      items: [
        { path: '/leads', label: 'Leads', icon: Target },
        { path: '/customers', label: 'Customers', icon: Users },
        { path: '/deals', label: 'Deals', icon: Handshake },
        { path: '/proposals', label: 'Proposals', icon: FileText },
        { path: '/activities', label: 'Activities', icon: Calendar },
        { path: '/handovers', label: 'Handovers', icon: Send },
      ],
    },
    {
      title: 'Management',
      items: [
        { path: '/reports', label: 'Reports', icon: ChartColumn, roles: ['SalesManager'] },
        { path: '/team', label: 'Team', icon: UserCog, roles: ['SalesManager'] },
        { path: '/settings', label: 'Settings', icon: Settings, roles: ['SalesManager'] },
      ],
    },
  ];

  // Filter items by role, then drop groups that end up empty
  groups = computed(() =>
    this.allGroups
      .map(g => ({ ...g, items: g.items.filter(i => this.auth.hasRole(i.roles)) }))
      .filter(g => g.items.length > 0),
  );
}
