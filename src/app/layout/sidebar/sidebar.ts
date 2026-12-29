import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  Calendar, ChartColumn, FileText, Handshake, LayoutDashboard,
  LucideAngularModule, Send, Settings, Target, UserCog, Users, Menu,
  PanelLeftClose
} from 'lucide-angular';
import { AuthService, LoginResult, } from '../../core/auth/auth.service';

type Role = LoginResult['role'];

interface NavItem {
  path: string;
  label: string;
  icon: any;
  roles?: Role[];
}

interface NavGroup {
  title: string;
  items: NavItem[];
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
      items: [
        {
          path: '/dashboard',
          label: 'Dashboard',
          icon: LayoutDashboard
        }
      ]
    },
    {
      title: 'Sales',
      items: [
        {
          path: '/leads',
          label: 'Leads',
          icon: Target
        },
        {
          path: '/customers',
          label: 'Customers',
          icon: Users
        },
        {
          path: '/deals',
          label: 'Deals',
          icon: Handshake
        }
      ]
    },
    {
      title: 'Management',
      items: [
        {
          path: '/reports',
          label: 'Reports',
          icon: ChartColumn,
          roles: ['Admin', 'SalesManager']
        },
        {
          path: '/team',
          label: 'Team',
          icon: UserCog,
          roles: ['Admin', 'SalesManager']
        },
        {
          path: '/settings',
          label: 'Settings',
          icon: Settings,
          roles: ['Admin']
        }
      ]
    }
  ];
  
  readonly groups = computed(() => {
    const role = this.auth.user()?.role;

    if (!role) {
      return [];
    }

    return this.allGroups
      .map(group => ({
        ...group,
        items: group.items.filter(item =>
          !item.roles || item.roles.includes(role)
        )
      }))
      .filter(group => group.items.length > 0);
  });
}
