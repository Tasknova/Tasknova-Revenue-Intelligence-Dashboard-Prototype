import { Link } from "react-router";
import { Calendar, Mail, MessageSquare, Mic, Phone, Sparkles, AlertTriangle, Database } from "lucide-react";
import type { Activity } from "../../data/activities-data";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

interface CustomerCommunicationTimelineProps {
  activities: Activity[];
  userRole: string;
  companyId: string;
}

const icons = {
  call: Phone,
  email: Mail,
  meeting: Calendar,
  note: MessageSquare,
  task: Calendar,
};

export function CustomerCommunicationTimeline({
  activities,
  userRole,
  companyId,
}: CustomerCommunicationTimelineProps) {
  return (
    <div className="space-y-4">
      {activities.map((activity) => {
        const Icon = icons[activity.type] || MessageSquare;
        return (
          <Card key={activity.id} className="border border-gray-200 bg-white p-5">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-gray-100 p-2">
                <Icon className="h-4 w-4 text-gray-700" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <div className="text-sm font-semibold text-gray-900">{activity.title}</div>
                  <Badge variant="outline" className="capitalize">{activity.type}</Badge>
                  {activity.recordingStatus && (
                    <Badge className="bg-blue-100 text-blue-700">{activity.recordingStatus}</Badge>
                  )}
                  {activity.consentStatus && (
                    <Badge className="bg-green-100 text-green-700">{activity.consentStatus}</Badge>
                  )}
                </div>
                <div className="mb-2 text-xs text-gray-600">{activity.timestamp}</div>
                <p className="mb-3 text-sm text-gray-700">{activity.aiSummary || activity.description}</p>
                {activity.tags?.length ? (
                  <div className="mb-3 flex flex-wrap gap-2">
                    {activity.tags.map((tag) => (
                      <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                ) : null}
                <div className="mb-3 grid grid-cols-1 gap-3 xl:grid-cols-3">
                  <div className="rounded-lg bg-green-50 p-3">
                    <div className="mb-1 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-green-700">
                      <Sparkles className="h-3.5 w-3.5" />
                      What went well
                    </div>
                    <ul className="space-y-1 text-sm text-green-900">
                      {(activity.strengths?.length ? activity.strengths : ["Positive signal detected"]).map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg bg-red-50 p-3">
                    <div className="mb-1 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-red-700">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      What went wrong
                    </div>
                    <ul className="space-y-1 text-sm text-red-900">
                      {(activity.issues?.length ? activity.issues : ["No major issue captured"]).map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg bg-blue-50 p-3">
                    <div className="mb-1 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                      <Database className="h-3.5 w-3.5" />
                      CRM + coaching
                    </div>
                    <ul className="space-y-1 text-sm text-blue-900">
                      {(activity.crmUpdates?.length ? activity.crmUpdates : activity.coachingNotes?.length ? activity.coachingNotes : ["No CRM update captured"]).slice(0, 3).map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {activity.recording && (
                    <Link to={`/${userRole}/meeting/${activity.id}/recording`}>
                      <Button size="sm" variant="outline">
                        <Mic className="mr-1 h-4 w-4" />
                        Review Recording
                      </Button>
                    </Link>
                  )}
                  <Link to={`/${userRole}/compose-email?type=customer-recap&company=${encodeURIComponent(activity.company)}&companyId=${companyId}&context=${encodeURIComponent(activity.title)}`}>
                    <Button size="sm" variant="outline">
                      <Mail className="mr-1 h-4 w-4" />
                      Draft Follow-up
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        );
      })}
      {!activities.length && (
        <Card className="border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-600">
          No communication history found for this account yet.
        </Card>
      )}
    </div>
  );
}
