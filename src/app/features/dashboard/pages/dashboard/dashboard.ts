import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Users,
  DollarSign,
  Handshake,
  TrendingUp,
  TrendingDown,
  Search,
  Bell,
  Plus,
  Phone,
  Mail,
  Calendar,
  MoreHorizontal,
} from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  imports: [LucideAngularModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  readonly icons = { Search, Bell, Plus, TrendingUp, TrendingDown, MoreHorizontal };

  stats = [
    { label: 'Total Customers', value: '1,284', change: '+12.5%', up: true, icon: Users, color: 'bg-blue-50 text-blue-600' },
    { label: 'Revenue', value: '$48,200', change: '+8.2%', up: true, icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Active Deals', value: '86', change: '-3.1%', up: false, icon: Handshake, color: 'bg-amber-50 text-amber-600' },
    { label: 'Conversion Rate', value: '24.8%', change: '+2.4%', up: true, icon: TrendingUp, color: 'bg-violet-50 text-violet-600' },
  ];

  pipeline = [
    { stage: 'Lead', count: 42, width: 'w-full', bar: 'bg-blue-500' },
    { stage: 'Contacted', count: 31, width: 'w-3/4', bar: 'bg-indigo-500' },
    { stage: 'Proposal', count: 18, width: 'w-1/2', bar: 'bg-amber-500' },
    { stage: 'Won', count: 9, width: 'w-1/4', bar: 'bg-emerald-500' },
  ];

  deals = [
    { name: 'Website Redesign', company: 'Angkor Tech', amount: '$12,000', status: 'Negotiation', badge: 'bg-amber-100 text-amber-700' },
    { name: 'Mobile App', company: 'Mekong Retail', amount: '$25,500', status: 'Won', badge: 'bg-emerald-100 text-emerald-700' },
    { name: 'CRM Setup', company: 'Phnom Penh Logistics', amount: '$8,400', status: 'Proposal', badge: 'bg-blue-100 text-blue-700' },
    { name: 'Support Contract', company: 'Bayon Hotel', amount: '$3,200', status: 'Lost', badge: 'bg-rose-100 text-rose-700' },
  ];

  activities = [
    { text: 'Call with Sophea (Angkor Tech)', time: '10:30 AM', icon: Phone, color: 'bg-blue-50 text-blue-600' },
    { text: 'Proposal email sent to Mekong Retail', time: '9:15 AM', icon: Mail, color: 'bg-violet-50 text-violet-600' },
    { text: 'Demo meeting with Bayon Hotel', time: 'Tomorrow, 2:00 PM', icon: Calendar, color: 'bg-amber-50 text-amber-600' },
  ];
}
