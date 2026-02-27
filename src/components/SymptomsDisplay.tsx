import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Edit2 } from "lucide-react";
import type { ExtractResponse } from "@/types/patient";
import { cn } from "@/lib/utils";

interface SymptomsDisplayProps {
  data: ExtractResponse;
  onConfirm: () => void;
  onEdit: () => void;
  isLoading?: boolean;
}

const severityStyles: Record<string, string> = {
  mild: "bg-success/15 text-success border-success/30",
  moderate: "bg-warning/15 text-warning border-warning/30",
  severe: "bg-destructive/15 text-destructive border-destructive/30",
};

export function SymptomsDisplay({ data, onConfirm, onEdit, isLoading }: SymptomsDisplayProps) {
  return (
    <Card className="shadow-card animate-fade-in-up">
      <CardHeader>
        <CardTitle className="font-display text-lg">Extracted Medical Data</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">Symptoms</p>
          <div className="flex flex-wrap gap-2">
            {data.symptoms.map((s) => (
              <Badge key={s} variant="secondary" className="text-sm px-3 py-1">
                {s}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">Duration</p>
            <p className="text-sm font-semibold text-foreground">{data.duration}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">Severity</p>
            <Badge className={cn("capitalize border", severityStyles[data.severity])}>
              {data.severity}
            </Badge>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">Possible Condition</p>
            <p className="text-sm font-semibold text-foreground">{data.possibleCondition}</p>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button onClick={onConfirm} disabled={isLoading} className="gap-2">
            <Check className="h-4 w-4" />
            Confirm & Save
          </Button>
          <Button variant="outline" onClick={onEdit} disabled={isLoading} className="gap-2">
            <Edit2 className="h-4 w-4" />
            Edit Data
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
