import { Link } from "react-router";
import { Mic, ShieldCheck } from "lucide-react";
import { Card } from "../../ui/card";
import { Button } from "../../ui/button";

interface RecordingExperienceCardProps {
  recordingSummary: {
    coverage: string;
    consentRate: string;
    disclosureMode: string;
    averageProcessingTime: string;
    nextAction: string;
  };
  onOpenSettings: () => void;
  onOpenMeeting: () => void;
}

export function RecordingExperienceCard({
  recordingSummary,
  onOpenSettings,
  onOpenMeeting,
}: RecordingExperienceCardProps) {
  return (
    <Card className="border border-gray-200 bg-white p-6">
      <div className="mb-5 flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">Meeting Recording Experience</h2>
          <p className="mt-1 text-xs text-gray-600">
            Quiet, compliant recording flows without a bot-first experience.
          </p>
        </div>
        <div className="rounded-lg bg-green-50 p-2 text-green-600">
          <ShieldCheck className="h-4 w-4" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-gray-50 p-4">
          <div className="text-xs text-gray-500">Recording coverage</div>
          <div className="mt-1 text-2xl font-semibold text-gray-900">{recordingSummary.coverage}</div>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <div className="text-xs text-gray-500">Consent captured</div>
          <div className="mt-1 text-2xl font-semibold text-gray-900">{recordingSummary.consentRate}</div>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <div className="text-xs text-gray-500">Disclosure mode</div>
          <div className="mt-1 text-sm font-medium text-gray-900">{recordingSummary.disclosureMode}</div>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <div className="text-xs text-gray-500">Avg processing time</div>
          <div className="mt-1 text-sm font-medium text-gray-900">{recordingSummary.averageProcessingTime}</div>
        </div>
      </div>
      <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        {recordingSummary.nextAction}
      </div>
      <div className="mt-5 flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onOpenSettings}>
          Configure Policies
        </Button>
        <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={onOpenMeeting}>
          <Mic className="mr-2 h-4 w-4" />
          Review Recording Flow
        </Button>
      </div>
    </Card>
  );
}
