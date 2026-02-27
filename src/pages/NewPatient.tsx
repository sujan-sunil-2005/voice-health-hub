import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import { SymptomsDisplay } from "@/components/SymptomsDisplay";
import { extractSymptoms, savePatient } from "@/services/api";
import type { ExtractResponse } from "@/types/patient";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

export default function NewPatient() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [transcript, setTranscript] = useState("");
  const [extractedData, setExtractedData] = useState<ExtractResponse | null>(null);
  const [extracting, setExtracting] = useState(false);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const handleTranscript = async (text: string) => {
    setTranscript(text);
    setExtracting(true);
    try {
      const result = await extractSymptoms(text);
      setExtractedData(result);
    } catch {
      toast({ title: "Extraction failed", variant: "destructive" });
    } finally {
      setExtracting(false);
    }
  };

  const handleConfirm = async () => {
    if (!name.trim() || !age || !gender) {
      toast({ title: "Please fill in all patient details", variant: "destructive" });
      return;
    }
    if (!extractedData) return;
    setSaving(true);
    try {
      await savePatient({
        name,
        age: Number(age),
        gender: gender as "male" | "female" | "other",
        symptoms: extractedData.symptoms,
        severity: extractedData.severity,
        possibleCondition: extractedData.possibleCondition,
        duration: extractedData.duration,
        transcript,
      });
      toast({ title: "Patient saved successfully!" });
      // Reset form
      setName(""); setAge(""); setGender(""); setTranscript(""); setExtractedData(null);
    } catch {
      toast({ title: "Failed to save patient", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl animate-fade-in-up">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">New Patient Entry</h2>
        <p className="text-sm text-muted-foreground">Record patient voice input and extract medical data</p>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display text-lg">Patient Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Patient Name</Label>
              <Input id="name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input id="age" type="number" placeholder="Age" min={0} max={150} value={age} onChange={(e) => setAge(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Gender</Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <VoiceRecorder onTranscript={handleTranscript} />

      {extracting && (
        <div className="flex items-center gap-3 justify-center py-8 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <span>Extracting symptoms from transcript...</span>
        </div>
      )}

      {extractedData && !extracting && (
        <SymptomsDisplay
          data={extractedData}
          onConfirm={handleConfirm}
          onEdit={() => setExtractedData(null)}
          isLoading={saving}
        />
      )}
    </div>
  );
}
