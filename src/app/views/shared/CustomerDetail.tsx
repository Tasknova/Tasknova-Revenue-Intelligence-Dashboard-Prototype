import { Link, useLocation, useNavigate, useParams } from "react-router";
import { ArrowLeft, Mail, Phone, Sparkles } from "lucide-react";
import { AccountMemoryPanel } from "../../components/customers/AccountMemoryPanel";
import { CustomerCommunicationTimeline } from "../../components/customers/CustomerCommunicationTimeline";
import { CustomerOverviewPanel } from "../../components/customers/CustomerOverviewPanel";
import { VendorMemoryPanel } from "../../components/customers/VendorMemoryPanel";
import { TimeSeriesChartCard } from "../../components/shared/TimeSeriesChartCard";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { activities } from "../../data/activities-data";
import { getCustomerById } from "../../data/customers-data";
import { deals } from "../../data/deals-data";

export function CustomerDetail() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const userRole = location.pathname.split("/")[1] || "rep";
  const customer = getCustomerById(id);
  const queryView = new URLSearchParams(location.search).get("view");

  const defaultTab = location.pathname.endsWith("/account-memory")
    ? "account-memory"
    : location.pathname.endsWith("/vendor-memory")
    ? "vendor-memory"
    : queryView === "overview"
    ? "overview"
    : "communication";

  const activeTab = defaultTab as "overview" | "communication" | "account-memory" | "vendor-memory";

  if (!customer) {
    return (
      <div className="p-6">
        <div className="mb-4 flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="h-8 w-8 p-0">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Customer not found</h1>
            <p className="mt-1 text-gray-600">This account is missing from the mock dataset.</p>
          </div>
        </div>
      </div>
    );
  }

  const companyActivities = activities
    .filter((activity) => activity.companyId === customer.companyId)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));

  const relatedDeals = deals
    .filter((deal) => {
      const dealCompany = deal.company.toLowerCase();
      const customerName = customer.name.toLowerCase();
      return dealCompany.includes(customerName) || customerName.includes(dealCompany);
    })
    .slice(0, 4)
    .map((deal) => ({
      id: deal.id,
      name: deal.name,
      stage: deal.stage,
      value: deal.value,
      nextStep: deal.nextStep,
    }));

  const tabs = [
    { id: "overview", label: "Overview", href: `/${userRole}/customer/${customer.id}` },
    { id: "communication", label: "Communication", href: `/${userRole}/customer/${customer.id}?view=communication` },
    { id: "account-memory", label: "Account Memory", href: `/${userRole}/customer/${customer.id}/account-memory` },
    { id: "vendor-memory", label: "Vendor Memory", href: `/${userRole}/customer/${customer.id}/vendor-memory` },
  ];
  const currentTab = activeTab;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b border-gray-200 bg-white">
        <div className="px-8 py-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mt-0.5 h-8 w-8 p-0">
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold text-gray-900">{customer.name}</h1>
                  <Badge variant="outline">{customer.industry}</Badge>
                  <Badge className="bg-blue-100 text-blue-700">{customer.segment}</Badge>
                  <Badge className="bg-green-100 text-green-700">{customer.health} health</Badge>
                </div>
                <p className="text-sm text-gray-600">
                  {customer.accountMemory.summary}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link to={`/${userRole}/compose-email?type=customer-follow-up&company=${encodeURIComponent(customer.name)}&companyId=${customer.companyId}`}>
                <Button variant="outline">
                  <Mail className="mr-2 h-4 w-4" />
                  Draft Email
                </Button>
              </Link>
              <Link to={`/${userRole}/call/${customer.id}`}>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Open Call Flow
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => (
              <Link key={tab.id} to={tab.href}>
                <Button
                  variant={currentTab === tab.id ? "default" : "outline"}
                  size="sm"
                  className={currentTab === tab.id ? "bg-blue-600 hover:bg-blue-700" : ""}
                >
                  {tab.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6 px-8 py-6">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <TimeSeriesChartCard
            title="Health Trend"
            description="A lightweight time-series view to keep account health and momentum visible."
            data={customer.healthHistory}
            xKey="month"
            seriesConfig={{
              score: { label: "Health Score", color: "#2563eb", type: "line" },
            }}
          />
          <Card className="border border-gray-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-600" />
              <h3 className="text-sm font-semibold text-gray-900">Communication Mix</h3>
            </div>
            <div className="space-y-3">
              {customer.communicationMix.map((point) => (
                <div key={point.label} className="rounded-lg border border-gray-200 p-3">
                  <div className="mb-2 text-sm font-medium text-gray-900">{point.label}</div>
                  <div className="grid grid-cols-3 gap-2 text-xs text-gray-600">
                    <div>Calls: <span className="font-medium text-gray-900">{point.calls}</span></div>
                    <div>Meetings: <span className="font-medium text-gray-900">{point.meetings}</span></div>
                    <div>Emails: <span className="font-medium text-gray-900">{point.emails}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {currentTab === "overview" && (
          <CustomerOverviewPanel
            customer={customer}
            relatedDeals={relatedDeals}
            communicationSummary={customer.communicationSummary}
          />
        )}

        {currentTab === "communication" && (
          <CustomerCommunicationTimeline
            activities={companyActivities}
            userRole={userRole}
            companyId={customer.companyId}
          />
        )}

        {currentTab === "account-memory" && (
          <AccountMemoryPanel memory={customer.accountMemory} userRole={userRole} customerId={customer.id} />
        )}

        {currentTab === "vendor-memory" && (
          <VendorMemoryPanel
            memory={customer.vendorMemory}
            competitors={customer.vendorMemory.competitorMentions}
            userRole={userRole}
            customerId={customer.id}
          />
        )}
      </div>
    </div>
  );
}
