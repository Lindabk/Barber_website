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
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'admin.dashboard' },
  { href: '/admin/appointments', icon: Calendar, label: 'admin.appointments' },
  { href: '/admin/services', icon: Scissors, label: 'admin.services' },
  { href: '/admin/employees', icon: Users, label: 'admin.employees' },
  { href: '/admin/availability', icon: Clock, label: 'admin.availability' },
  { href: '/admin/customers', icon: UserCheck, label: 'admin.customers' },
  { href: '/admin/reviews', icon: Star, label: 'admin.reviews' },
  { href: '/admin/gallery', icon: ImageIcon, label: 'admin.gallery' },
  { href: '/admin/settings', icon: Settings, label: 'admin.settings' },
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
          <div className="flex h-16 items-center border-b px-6">
            <Link href="/admin" className="flex items-center space-x-2">
              <Scissors className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Admin</span>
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
