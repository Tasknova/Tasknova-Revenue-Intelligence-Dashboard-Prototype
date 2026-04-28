import { Link } from "react-router";
import { Calendar, Mail, Phone } from "lucide-react";
import type { Activity } from "../../../data/activities-data";
import { Card } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";

interface UnifiedCommunicationSectionProps {
  activitySummary: {
    calls: number;
    meetings: number;
    emails: number;
    followUpsRecommended: number;
  };
  recentActivities: Activity[];
  userRole: string;
}

const icons = {
  call: Phone,
  meeting: Calendar,
  email: Mail,
  note: Mail,
  task: Calendar,
};

export function UnifiedCommunicationSection({
  activitySummary,
  recentActivities,
  userRole,
}: UnifiedCommunicationSectionProps) {
  return (
    <Card className="border border-gray-200 bg-white p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">Unified Communication</h2>
          <p className="mt-1 text-xs text-gray-600">
            Calls, meetings, and email touchpoints in one operating view.
          </p>
        </div>
        <Link to={`/${userRole}/activities`}>
          <Button variant="outline" size="sm" className="h-8 text-xs">
            Open Activity Feed
          </Button>
        </Link>
      </div>
      <div className="mb-5 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-2xl font-semibold text-gray-900">{activitySummary.calls}</div>
          <div className="mt-1 text-xs text-gray-600">Calls this period</div>
        </div>
        <div className="rounded-lg bg-purple-50 p-4">
          <div className="text-2xl font-semibold text-gray-900">{activitySummary.meetings}</div>
          <div className="mt-1 text-xs text-gray-600">Meetings this period</div>
        </div>
        <div className="rounded-lg bg-teal-50 p-4">
          <div className="text-2xl font-semibold text-gray-900">{activitySummary.emails}</div>
          <div className="mt-1 text-xs text-gray-600">Emails this period</div>
        </div>
        <div className="rounded-lg bg-amber-50 p-4">
          <div className="text-2xl font-semibold text-gray-900">{activitySummary.followUpsRecommended}</div>
          <div className="mt-1 text-xs text-gray-600">Follow-ups recommended</div>
        </div>
      </div>
      <div className="space-y-3">
        {recentActivities.map((activity) => {
          const Icon = icons[activity.type] || Mail;
          return (
            <div key={activity.id} className="flex items-start gap-4 rounded-lg border border-gray-200 p-4">
              <div className="rounded-lg bg-gray-100 p-2">
                <Icon className="h-4 w-4 text-gray-700" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <div className="text-sm font-medium text-gray-900">{activity.title}</div>
                  <Badge variant="outline" className="text-[11px] capitalize">
                    {activity.type}
                  </Badge>
                  {activity.followUpRecommended && (
                    <Badge className="bg-amber-100 text-amber-700">Follow-up</Badge>
                  )}
                </div>
                <p className="mb-2 text-xs text-gray-600">
                  {activity.company} • {activity.timestamp}
                </p>
                <p className="text-sm text-gray-700">{activity.aiSummary || activity.description}</p>
              </div>
              <Link to={`/${userRole}/customer/${activity.companyId}`}>
                <Button variant="ghost" size="sm" className="h-8 text-xs">
                  View Account
                </Button>
              </Link>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
