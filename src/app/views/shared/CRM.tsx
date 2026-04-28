import { Link, useLocation } from "react-router";
import { useMemo } from "react";
import { Building2, CheckCircle2, Database, FileText, Mail, Phone, RefreshCw } from "lucide-react";
import { activities } from "../../data/activities-data";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";

export function CRM() {
  const location = useLocation();
  const basePath = location.pathname.split("/")[1] || "rep";

  const crmRows = useMemo(
    () =>
      activities
        .filter((activity) => activity.crmUpdates?.length)
        .map((activity) => ({
          id: activity.id,
          companyId: activity.companyId,
          company: activity.company,
          title: activity.title,
          type: activity.type,
          updates: activity.crmUpdates || [],
          timestamp: activity.timestamp,
        })),
    [],
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b border-gray-200 bg-white">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">CRM Updates</h1>
              <p className="mt-1 text-sm text-gray-600">Track what should be written back to CRM after calls, emails, and meetings.</p>
            </div>
            <Button variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Sync Queue
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-6">
        {crmRows.map((row) => (
          <Card key={row.id} className="border border-gray-200 bg-white p-5">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-gray-900">{row.title}</h2>
                  <Badge className="bg-blue-100 text-blue-700">{row.type}</Badge>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
                  <span className="flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" />
                    {row.company}
                  </span>
                  <span>{row.timestamp}</span>
                </div>
              </div>
              <Link to={`/${basePath}/customer/${row.companyId}?view=communication`}>
                <Button variant="outline" size="sm">Open Timeline</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-600">
                  <Database className="h-3.5 w-3.5" />
                  CRM fields / actions
                </div>
                <ul className="space-y-2 text-sm text-gray-800">
                  {row.updates.map((update) => (
                    <li key={update} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-600" />
                      <span>{update}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-blue-50 p-4">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-700">Source signals</div>
                <div className="flex flex-wrap gap-2">
                  {row.type === "call" && <Badge className="bg-white text-blue-700"><Phone className="mr-1 h-3 w-3" />Call</Badge>}
                  {row.type === "email" && <Badge className="bg-white text-blue-700"><Mail className="mr-1 h-3 w-3" />Email</Badge>}
                  {row.type === "meeting" && <Badge className="bg-white text-blue-700"><FileText className="mr-1 h-3 w-3" />Meeting</Badge>}
                </div>
                <p className="mt-3 text-sm text-blue-900">
                  This row represents the CRM data the system should persist after analyzing the conversation.
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
