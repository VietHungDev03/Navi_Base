'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { Card } from '@/components/ui/card';

export default function SOSCasesPage() {
  return (
    <MainLayout>
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Quản lý Trường hợp SOS</h1>
        <Card className="p-8">
          <p className="text-muted-foreground">Trang quản lý trường hợp SOS - Sắp ra mắt</p>
        </Card>
      </div>
    </MainLayout>
  );
}
