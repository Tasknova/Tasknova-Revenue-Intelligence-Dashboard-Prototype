import { Link, useLocation } from "react-router";
import { useMemo, useState } from "react";
import { Mail, Search, Filter, Clock, Building2, Sparkles, Send, ArrowUpRight } from "lucide-react";
import { activities } from "../../data/activities-data";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";

export function Emails() {
  const location = useLocation();
  const basePath = location.pathname.split("/")[1] || "rep";
  const [searchQuery, setSearchQuery] = useState("");

  const emails = useMemo(
    () =>
      activities.filter((activity) => activity.type === "email").filter((email) => {
        const q = searchQuery.toLowerCase();
        return (
          email.title.toLowerCase().includes(q) ||
          email.company.toLowerCase().includes(q) ||
          email.contactName.toLowerCase().includes(q)
        );
      }),
    [searchQuery],
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b border-gray-200 bg-white">
        <div className="px-6 py-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Emails</h1>
              <p className="mt-1 text-sm text-gray-600">Track customer email threads, follow-up quality, and handoff risk.</p>
            </div>
            <Link to={`/${basePath}/compose-email`}>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Send className="mr-2 h-4 w-4" />
                Compose
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by subject, account, or contact..."
                className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-6">
        {emails.map((email) => (
          <Card key={email.id} className="border border-gray-200 bg-white p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold text-gray-900">{email.title}</h2>
                  <Badge className="bg-purple-100 text-purple-700">Email</Badge>
                  {email.followUpRecommended && <Badge className="bg-amber-100 text-amber-700">Follow-up needed</Badge>}
                </div>
                <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-gray-600">
                  <span className="flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" />
                    {email.company}
                  </span>
                  <span>{email.contactName}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {email.timestamp}
                  </span>
                </div>
                <p className="mb-3 text-sm text-gray-700">{email.aiSummary || email.description}</p>
                <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
                  <div className="rounded-lg bg-green-50 p-3">
                    <div className="mb-1 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-green-700">
                      <Sparkles className="h-3.5 w-3.5" />
                      What was good
                    </div>
                    <ul className="space-y-1 text-sm text-green-900">
                      {(email.strengths?.length ? email.strengths : ["Clear follow-up intent"]).map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg bg-red-50 p-3">
                    <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-red-700">What needs work</div>
                    <ul className="space-y-1 text-sm text-red-900">
                      {(email.issues?.length ? email.issues : ["No major issues captured"]).map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Link to={`/${basePath}/customer/${email.companyId}?view=communication`}>
                  <Button variant="outline" size="sm">Open Account</Button>
                </Link>
                <Link to={`/${basePath}/compose-email?type=customer-recap&company=${encodeURIComponent(email.company)}&companyId=${email.companyId}&contactName=${encodeURIComponent(email.contactName)}&context=${encodeURIComponent(email.title)}`}>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Reply Draft
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
