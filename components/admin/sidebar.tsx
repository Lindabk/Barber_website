'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/lib/i18n/context';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Calendar,
  Scissors,
  Users,
  Clock,
  UserCheck,
  Star,
  Image as ImageIcon,
  Settings,
  LogOut,
  Menu,
  X,
  Globe,
  Megaphone,
  Bell,
  BarChart3,
  Building2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'admin.nav.overview' },
  { href: '/admin/appointments', icon: Calendar, label: 'admin.nav.appointments' },
  { href: '/admin/calendar', icon: Calendar, label: 'admin.nav.calendar' },
  { href: '/admin/services', icon: Scissors, label: 'admin.nav.services' },
  { href: '/admin/employees', icon: Users, label: 'admin.nav.barbers' },
  { href: '/admin/customers', icon: UserCheck, label: 'admin.nav.customers' },
  { href: '/admin/availability', icon: Clock, label: 'admin.nav.workingHours' },
  { href: '/admin/reviews', icon: Star, label: 'admin.nav.reviews' },
  { href: '/admin/gallery', icon: ImageIcon, label: 'admin.nav.gallery' },
  { href: '/admin/website', icon: Globe, label: 'admin.nav.website' },
  { href: '/admin/promotions', icon: Megaphone, label: 'admin.nav.promotions' },
  { href: '/admin/notifications', icon: Bell, label: 'admin.nav.notifications' },
  { href: '/admin/reports', icon: BarChart3, label: 'admin.nav.reports' },
  { href: '/admin/settings', icon: Settings, label: 'admin.nav.settings' },
];

export function Sidebar() {
  const { t, dir } = useI18n();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-screen border-r bg-background transition-all duration-300',
          collapsed ? 'w-0 overflow-hidden' : 'w-64',
          'lg:static lg:w-64'
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center border-b px-6 bg-card">
            <Link href="/admin" className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary">
                <Scissors className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm leading-tight">VIP Salon</span>
                <span className="text-xs text-muted-foreground">de Coiff</span>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive(item.href)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{t(item.label)}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="border-t p-4">
            <Button variant="ghost" className="w-full justify-start" asChild>
              <Link href="/auth/signout">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Link>
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {collapsed && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/50"
          onClick={() => setCollapsed(false)}
        />
      )}
    </>
  );
}
