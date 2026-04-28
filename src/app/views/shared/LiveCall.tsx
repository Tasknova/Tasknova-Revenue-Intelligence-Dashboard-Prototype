import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Mic,
  MicOff,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";

export function LiveCall() {
  const navigate = useNavigate();
  const location = useLocation();
  const basePath = location.pathname.split("/")[1] || "rep";
  const [recordingState, setRecordingState] = useState<"armed" | "recording" | "processing">("armed");
  const [consentState, setConsentState] = useState<"banner" | "logged">("banner");
  const [isTranscriptExpanded, setIsTranscriptExpanded] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-4 flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="h-8 w-8 p-0">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-semibold">Live Call</h1>
          <p className="mt-1 text-gray-600">In-call recording, transcript preview, and consent-aware capture.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <Card className="overflow-hidden border border-gray-200 bg-white">
          <div className="border-b border-gray-200 bg-gray-900 p-6 text-white">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold">Discovery Call • Acme Corp</div>
                <div className="mt-1 text-sm text-white/70">No bot join flow. Recording starts quietly once consent is captured.</div>
              </div>
              <Badge className="bg-white/10 text-white">
                <Video className="mr-1 h-3 w-3" />
                Live
              </Badge>
            </div>
            <div className="aspect-video rounded-lg border border-white/10 bg-black/30" />
          </div>

          <div className="space-y-4 p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-blue-100 text-blue-700">
                {recordingState === "armed"
                  ? "Recording armed"
                  : recordingState === "recording"
                  ? "Recording in progress"
                  : "Processing after call"}
              </Badge>
              <Badge className="bg-green-100 text-green-700">
                {consentState === "banner" ? "Disclosure shown" : "Consent logged"}
              </Badge>
            </div>

            <div className="rounded-lg border border-gray-200 bg-blue-50 p-4">
              <div className="mb-1 text-sm font-semibold text-blue-900">Non-intrusive recording UX</div>
              <p className="text-sm text-blue-800">
                Participants see a light banner and recording indicator. No assistant bot joins the call.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() =>
                  setRecordingState((current) =>
                    current === "armed" ? "recording" : current === "recording" ? "processing" : "armed",
                  )
                }
              >
                {recordingState === "recording" ? (
                  <>
                    <MicOff className="mr-2 h-4 w-4" />
                    Stop Recording
                  </>
                ) : (
                  <>
                    <Mic className="mr-2 h-4 w-4" />
                    {recordingState === "processing" ? "Reset Demo" : "Start Recording"}
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={() => setConsentState((current) => (current === "banner" ? "logged" : "banner"))}>
                <ShieldCheck className="mr-2 h-4 w-4" />
                Toggle Consent State
              </Button>
              <Link to={`/${basePath}/meeting/1/recording`}>
                <Button variant="outline">Open Review Screen</Button>
              </Link>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="border border-gray-200 bg-white p-6">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-600" />
              <h2 className="text-sm font-semibold text-gray-900">Live Transcript Preview</h2>
            </div>
            <div className="space-y-3 text-sm text-gray-700">
              <p>
                Prospect: “Our security team wants clarity on rollout ownership before we commit.”
              </p>
              <p>
                Rep: “I’ll send the owner matrix and implementation timeline right after this call.”
              </p>
              {isTranscriptExpanded && (
                <>
                  <p>Prospect: “That would help. We also want to understand how recording disclosure works for our end users.”</p>
                  <p>Rep: “We use a passive disclosure banner and log consent without adding any assistant participant to the meeting.”</p>
                </>
              )}
            </div>
            <button
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600"
              onClick={() => setIsTranscriptExpanded((current) => !current)}
            >
              {isTranscriptExpanded ? "Show less" : "Show more"}
              <ChevronDown className={`h-4 w-4 transition-transform ${isTranscriptExpanded ? "rotate-180" : ""}`} />
            </button>
          </Card>

          <Card className="border border-gray-200 bg-white p-6">
            <h2 className="mb-4 text-sm font-semibold text-gray-900">Post-call flow</h2>
            <div className="space-y-3">
              {[
                "Recording saved to review workspace",
                "Consent trail attached to meeting record",
                "AI recap and next-step draft generated",
              ].map((step) => (
                <div key={step} className="flex items-center gap-3 rounded-lg border border-gray-200 p-3">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-700">{step}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
