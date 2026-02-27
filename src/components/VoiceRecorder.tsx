import { useState, useRef, useCallback } from "react";
import { Mic, Square, Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { transcribeAudio } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

interface VoiceRecorderProps {
  onTranscript: (transcript: string) => void;
}

export function VoiceRecorder({ onTranscript }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
        await processAudio(blob);
      };

      recorder.start();
      setIsRecording(true);
    } catch {
      toast({ title: "Microphone access denied", description: "Please allow microphone access to record.", variant: "destructive" });
    }
  }, [toast]);

  const stopRecording = useCallback(() => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  }, []);

  const processAudio = async (audio: Blob | File) => {
    setIsTranscribing(true);
    try {
      const result = await transcribeAudio(audio);
      setTranscript(result.transcript);
      onTranscript(result.transcript);
      toast({ title: "Transcription complete", description: "Audio has been transcribed successfully." });
    } catch {
      toast({ title: "Transcription failed", variant: "destructive" });
    } finally {
      setIsTranscribing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAudioUrl(URL.createObjectURL(file));
      processAudio(file);
    }
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="font-display text-lg">Voice Recording</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          {!isRecording ? (
            <Button onClick={startRecording} disabled={isTranscribing} className="gap-2">
              <Mic className="h-4 w-4" />
              Start Recording
            </Button>
          ) : (
            <Button onClick={stopRecording} variant="destructive" className="gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-pulse-recording absolute inline-flex h-full w-full rounded-full bg-destructive-foreground" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-destructive-foreground" />
              </span>
              <Square className="h-4 w-4" />
              Stop Recording
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            disabled={isRecording || isTranscribing}
            className="gap-2"
          >
            <Upload className="h-4 w-4" />
            Upload Audio
          </Button>
          <input ref={fileInputRef} type="file" accept="audio/*" className="hidden" onChange={handleFileUpload} />
        </div>

        {isRecording && (
          <div className="flex items-center gap-2 text-destructive text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-recording absolute inline-flex h-full w-full rounded-full bg-destructive" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-destructive" />
            </span>
            Recording in progress...
          </div>
        )}

        {audioUrl && !isRecording && (
          <audio controls src={audioUrl} className="w-full" />
        )}

        {isTranscribing && (
          <div className="flex items-center gap-3 py-6 justify-center text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span>Transcribing audio...</span>
          </div>
        )}

        {transcript && !isTranscribing && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Transcript</label>
            <Textarea
              value={transcript}
              onChange={(e) => {
                setTranscript(e.target.value);
                onTranscript(e.target.value);
              }}
              rows={5}
              className="resize-none"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
