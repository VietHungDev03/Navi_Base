'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AlertCircle,
  Calendar,
  LayoutDashboard,
  LogOut,
  Pill,
  Users,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/userSlice';
import { cn } from '@/lib/utils';

const menuItems = [
  {
    label: 'Tổng quan',
    icon: LayoutDashboard,
    href: '/dashboard',
  },
  {
    label: 'Bệnh nhân',
    icon: Users,
    href: '/patients',
  },
  {
    label: 'Đơn thuốc',
    icon: Pill,
    href: '/prescriptions',
  },
  {
    label: 'Lịch hẹn',
    icon: Calendar,
    href: '/appointments',
  },
  {
    label: 'Trường hợp SOS',
    icon: AlertCircle,
    href: '/sos-cases',
  },
];

interface SidebarProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function Sidebar({ isOpen, onOpenChange }: SidebarProps) {
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
    onOpenChange(false);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
          onClick={() => onOpenChange(false)}
        />
      )}

      <aside
        className={cn(
          'fixed left-4 top-4 z-50 flex h-[calc(100dvh-2rem)] w-64 flex-col rounded-[28px] border border-white/70 bg-white text-sidebar-foreground shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition-transform duration-300 md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-[calc(100%+1rem)]'
        )}
      >
        <div className="flex h-[88px] items-center justify-between border-b border-slate-100 px-5">
          <Link
            href="/dashboard"
            className="flex min-w-0 items-center"
            onClick={() => onOpenChange(false)}
          >
            <span className="flex h-14 w-auto max-w-[220px] shrink-0 items-center justify-center overflow-hidden">
              <Image
                src="/logo.png"
                alt="NAVI logo"
                width={220}
                height={56}
                className="h-full w-full object-contain"
                priority
              />
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full md:hidden"
            onClick={() => onOpenChange(false)}
            aria-label="Đóng menu"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Button
                key={item.href}
                asChild
                variant="ghost"
                className={cn(
                  'h-11 w-full justify-start gap-3 rounded-2xl px-3.5 text-[15px] font-medium text-slate-600 hover:bg-[#f4f7ff] hover:text-slate-900',
                  isActive && 'bg-[#eef4ff] text-blue-700 hover:bg-[#e9f1ff] hover:text-blue-700'
                )}
              >
                <Link
                  href={item.href}
                  className="relative flex w-full items-center gap-3"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onOpenChange(false)}
                >
                  <span
                    className={cn(
                      'absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-transparent transition-colors',
                      isActive && 'bg-blue-600'
                    )}
                  />
                  <Icon className={cn('h-4 w-4', isActive && 'text-blue-600')} />
                  <span className="truncate">{item.label}</span>
                </Link>
              </Button>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-3">
          <Button
            variant="ghost"
            className="h-11 w-full justify-start gap-3 rounded-2xl px-3.5 text-[15px] font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            <span className="truncate">Đăng xuất</span>
          </Button>
        </div>
      </aside>
    </>
  );
}
