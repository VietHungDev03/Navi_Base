'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { Card } from '@/components/ui/card';

export default function PrescriptionsPage() {
  return (
    <MainLayout>
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Quản lý Đơn thuốc</h1>
        <Card className="p-8">
          <p className="text-muted-foreground">Trang quản lý đơn thuốc - Sắp ra mắt</p>
        </Card>
      </div>
    </MainLayout>
  );
}
