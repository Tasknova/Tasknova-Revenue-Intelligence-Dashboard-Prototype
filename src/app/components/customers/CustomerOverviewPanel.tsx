import { Building2, DollarSign, ShieldCheck, TrendingUp } from "lucide-react";
import type { CustomerRecord } from "../../data/customers-data";
import { Card } from "../ui/card";

interface CustomerOverviewPanelProps {
  customer: CustomerRecord;
  relatedDeals: Array<{ id: string; name: string; stage: string; value: number; nextStep: string }>;
  communicationSummary: CustomerRecord["communicationSummary"];
}

export function CustomerOverviewPanel({
  customer,
  relatedDeals,
  communicationSummary,
}: CustomerOverviewPanelProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
        <Card className="border border-gray-200 bg-white p-5">
          <div className="text-xs text-gray-500">Account health</div>
          <div className="mt-2 text-3xl font-semibold text-gray-900">{customer.health}</div>
          <div className="mt-1 text-sm text-gray-600">Trend: {customer.healthTrend}</div>
        </Card>
        <Card className="border border-gray-200 bg-white p-5">
          <div className="text-xs text-gray-500">Communication response rate</div>
          <div className="mt-2 text-3xl font-semibold text-gray-900">{communicationSummary.responseRate}</div>
          <div className="mt-1 text-sm text-gray-600">{communicationSummary.openThreads} open threads</div>
        </Card>
        <Card className="border border-gray-200 bg-white p-5">
          <div className="text-xs text-gray-500">Open deal value</div>
          <div className="mt-2 text-3xl font-semibold text-gray-900">{customer.dealValue}</div>
          <div className="mt-1 text-sm text-gray-600">{customer.openDeals} active opportunities</div>
        </Card>
        <Card className="border border-gray-200 bg-white p-5">
          <div className="text-xs text-gray-500">Preferred channel</div>
          <div className="mt-2 text-2xl font-semibold text-gray-900">{communicationSummary.nextBestChannel}</div>
          <div className="mt-1 text-sm text-gray-600">Suggested from recent engagement</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card className="border border-gray-200 bg-white p-5">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-blue-600" />
            <h3 className="text-sm font-semibold text-gray-900">Account Snapshot</h3>
          </div>
          <p className="mb-4 text-sm text-gray-700">{customer.accountMemory.summary}</p>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Current goals</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {customer.accountMemory.goals.map((goal) => (
                  <li key={goal}>• {goal}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Known blockers</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {customer.accountMemory.blockers.length ? customer.accountMemory.blockers.map((blocker) => (
                  <li key={blocker}>• {blocker}</li>
                )) : <li>• No active blockers captured</li>}
              </ul>
            </div>
          </div>
        </Card>

        <Card className="border border-gray-200 bg-white p-5">
          <div className="mb-4 flex items-center gap-2">
            <Building2 className="h-4 w-4 text-purple-600" />
            <h3 className="text-sm font-semibold text-gray-900">Open Deals</h3>
          </div>
          <div className="space-y-3">
            {relatedDeals.length ? relatedDeals.map((deal) => (
              <div key={deal.id} className="rounded-lg border border-gray-200 p-4">
                <div className="mb-1 flex items-center justify-between gap-3">
                  <div className="text-sm font-medium text-gray-900">{deal.name}</div>
                  <div className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                    <DollarSign className="h-3.5 w-3.5" />
                    {deal.value.toLocaleString()}
                  </div>
                </div>
                <div className="mb-2 text-xs text-gray-600">{deal.stage}</div>
                <div className="text-sm text-gray-700">{deal.nextStep}</div>
              </div>
            )) : (
              <div className="rounded-lg border border-dashed border-gray-300 p-4 text-sm text-gray-600">
                No active deals mapped for this account.
              </div>
            )}
          </div>
        </Card>
      </div>

      <Card className="border border-gray-200 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-green-600" />
          <h3 className="text-sm font-semibold text-gray-900">Stakeholder Memory</h3>
        </div>
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
          {customer.accountMemory.stakeholders.map((stakeholder) => (
            <div key={stakeholder.name} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
              <div className="text-sm font-medium text-gray-900">{stakeholder.name}</div>
              <div className="mt-1 text-xs text-gray-600">{stakeholder.role}</div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="capitalize text-gray-600">{stakeholder.influence} influence</span>
                <span className="capitalize text-gray-900">{stakeholder.sentiment}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
