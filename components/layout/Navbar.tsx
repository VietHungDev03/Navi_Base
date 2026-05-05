'use client';

import { useEffect, useMemo, useState } from 'react';
import { useTheme } from 'next-themes';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/slices/userSlice';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell, LogOut, Menu, Moon, Settings, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  onMenuClick?: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.data);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const displayName = user?.name?.trim() || 'Khách';
  const isDarkMode = mounted && resolvedTheme === 'dark';
  const formattedDate = useMemo(
    () =>
      new Intl.DateTimeFormat('vi-VN', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }).format(new Date()),
    []
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="sticky top-0 z-30 bg-[#f3f5fb]/95 px-4 pb-4 pt-4 backdrop-blur-sm md:px-6 md:pb-5 md:pt-5">
      <div className="flex h-[72px] items-center gap-3 rounded-[24px] border border-white/60 bg-white px-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)] sm:px-5">
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 rounded-full md:hidden"
          onClick={onMenuClick}
          aria-label="Mở menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="min-w-0 flex-1 text-left">
          <h1 className="truncate text-lg font-semibold text-slate-900">
            Chào buổi sáng, {displayName}
          </h1>
          <p className="mt-1 hidden text-xs text-slate-500 sm:block">
            {formattedDate}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="relative rounded-full border-[#e6ebf5] bg-[#f7f9fc] text-slate-600 shadow-none hover:bg-[#edf2ff] hover:text-slate-900"
            aria-label="Thông báo"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-blue-600" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(isDarkMode ? 'light' : 'dark')}
            className="rounded-full border-[#e6ebf5] bg-[#f7f9fc] text-slate-600 shadow-none hover:bg-[#edf2ff] hover:text-slate-900"
            aria-label={isDarkMode ? 'Bật giao diện sáng' : 'Bật giao diện tối'}
          >
            {isDarkMode ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-auto rounded-full px-1.5 py-1">
                <div className="flex items-center gap-2">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user?.avatar} alt={displayName} />
                    <AvatarFallback className="bg-blue-600 text-white">
                      {displayName.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden text-left md:block">
                    <p className="max-w-[112px] truncate text-sm font-semibold text-slate-900">
                      {displayName}
                    </p>
                    <p className="text-xs text-slate-500">Staff</p>
                  </div>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{displayName}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user?.email || 'user@example.com'}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Cài đặt</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Đăng xuất</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
