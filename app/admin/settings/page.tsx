'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings } from 'lucide-react';

export default function AdminSettingsPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Paramètres</h1>
        <p className="text-muted-foreground mt-1">Configurez votre salon</p>
      </div>

      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            Paramètres généraux
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center text-muted-foreground border border-dashed rounded-lg">
            <div className="text-center">
              <Settings className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Configuration</p>
              <p className="text-sm mt-2">Cette section sera implémentée dans une phase ultérieure</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
