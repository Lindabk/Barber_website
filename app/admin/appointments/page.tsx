'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

export default function AdminAppointmentsPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Rendez-vous</h1>
        <p className="text-muted-foreground mt-1">Gérez tous vos rendez-vous</p>
      </div>

      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Liste des rendez-vous
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center text-muted-foreground border border-dashed rounded-lg">
            <div className="text-center">
              <Calendar className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Gestion des rendez-vous</p>
              <p className="text-sm mt-2">Cette section sera implémentée dans une phase ultérieure</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
