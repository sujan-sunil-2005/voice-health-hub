import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import type { Patient } from "@/types/patient";
import { cn } from "@/lib/utils";

interface PatientModalProps {
  patient: Patient | null;
  open: boolean;
  onClose: () => void;
}

const severityStyles: Record<string, string> = {
  mild: "bg-success/15 text-success border-success/30",
  moderate: "bg-warning/15 text-warning border-warning/30",
  severe: "bg-destructive/15 text-destructive border-destructive/30",
};

export function PatientModal({ patient, open, onClose }: PatientModalProps) {
  if (!patient) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">{patient.name}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Age</p>
              <p className="font-medium">{patient.age}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Gender</p>
              <p className="font-medium capitalize">{patient.gender}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Date</p>
              <p className="font-medium">{patient.date}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Severity</p>
              <Badge className={cn("capitalize border", severityStyles[patient.severity])}>
                {patient.severity}
              </Badge>
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">Symptoms</p>
            <div className="flex flex-wrap gap-2">
              {patient.symptoms.map((s) => (
                <Badge key={s} variant="secondary">{s}</Badge>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Possible Condition</p>
            <p className="text-sm font-medium">{patient.possibleCondition}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Duration</p>
            <p className="text-sm font-medium">{patient.duration}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Transcript</p>
            <p className="text-sm bg-muted/50 rounded-lg p-3">{patient.transcript}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
