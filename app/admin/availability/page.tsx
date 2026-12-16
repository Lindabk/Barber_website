'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock } from 'lucide-react';

export default function AdminAvailabilityPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Horaires de travail</h1>
        <p className="text-muted-foreground mt-1">Gérez vos horaires d'ouverture et disponibilités</p>
      </div>

      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Horaires et disponibilités
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center text-muted-foreground border border-dashed rounded-lg">
            <div className="text-center">
              <Clock className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Gestion des horaires</p>
              <p className="text-sm mt-2">Cette section sera implémentée dans une phase ultérieure</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
