import { useEffect, useState } from "react";
import { Users, Activity, AlertTriangle, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPatients } from "@/services/api";
import type { Patient } from "@/types/patient";
import { Skeleton } from "@/components/ui/skeleton";

function StatCard({ icon: Icon, label, value, trend, color }: {
  icon: typeof Users;
  label: string;
  value: string;
  trend?: string;
  color: string;
}) {
  return (
    <Card className="shadow-card">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-2xl font-display font-bold text-foreground mt-1">{value}</p>
            {trend && <p className="text-xs text-success mt-1">{trend}</p>}
          </div>
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPatients().then((p) => { setPatients(p); setLoading(false); });
  }, []);

  const severeCount = patients.filter((p) => p.severity === "severe").length;

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">Dashboard</h2>
        <p className="text-sm text-muted-foreground">Overview of your clinical operations</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={Users} label="Total Patients" value={String(patients.length)} trend="+12% this week" color="bg-primary/10 text-primary" />
          <StatCard icon={Activity} label="Recordings Today" value="8" trend="+3 from yesterday" color="bg-info/10 text-info" />
          <StatCard icon={AlertTriangle} label="Severe Cases" value={String(severeCount)} color="bg-destructive/10 text-destructive" />
          <StatCard icon={TrendingUp} label="AI Accuracy" value="94%" color="bg-success/10 text-success" />
        </div>
      )}

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display text-lg">Recent Patients</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-12 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="divide-y divide-border">
              {patients.slice(0, 5).map((p) => (
                <div key={p.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.symptoms.join(", ")}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{p.date}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
