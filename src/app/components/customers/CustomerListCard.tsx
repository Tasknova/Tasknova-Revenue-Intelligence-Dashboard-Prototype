import { Link } from "react-router";
import { ArrowDown, ArrowUp, Calendar, DollarSign, Mail, MessageSquare, Phone, Users } from "lucide-react";
import type { CustomerRecord } from "../../data/customers-data";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

interface CustomerListCardProps {
  customer: CustomerRecord;
  userRole: string;
}

export function CustomerListCard({ customer, userRole }: CustomerListCardProps) {
  const trendIcon =
    customer.healthTrend === "up" ? (
      <ArrowUp className="h-3 w-3" />
    ) : customer.healthTrend === "down" ? (
      <ArrowDown className="h-3 w-3" />
    ) : null;

  return (
    <Card className="border border-gray-200 bg-white p-5 transition-all hover:shadow-md">
      <div className="flex items-start gap-6">
        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-teal-500 text-xl font-bold text-white">
          {customer.logo}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex items-start justify-between gap-4">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Link
                  to={`/${userRole}/customer/${customer.id}`}
                  className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                >
                  {customer.name}
                </Link>
                <Badge variant="outline">{customer.size}</Badge>
                <Badge variant="outline">{customer.industry}</Badge>
                <Badge className="bg-blue-100 text-blue-700">{customer.segment}</Badge>
              </div>
              <div className="mb-2 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {customer.contacts} contacts
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  {customer.totalCalls} conversations
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  {customer.openDeals} active deals
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span>Owner: <span className="font-medium text-gray-900">{customer.owner}</span></span>
                <span>Revenue: <span className="font-medium text-gray-900">{customer.totalRevenue}</span></span>
                <span>Conversion: <span className="font-medium text-gray-900">{customer.conversionRate}%</span></span>
              </div>
            </div>
            <div className="rounded-lg bg-gray-50 px-4 py-3 text-center">
              <div className="text-2xl font-semibold text-gray-900">{customer.health}</div>
              <div className="text-xs text-gray-500">Health</div>
              <div className="mt-1 inline-flex items-center gap-1 text-xs text-gray-600">
                {trendIcon}
                {customer.healthTrend}
              </div>
            </div>
          </div>

          <div className="mb-4 grid grid-cols-1 gap-3 rounded-lg bg-gray-50 p-4 xl:grid-cols-4">
            <div>
              <div className="text-xs text-gray-500">Deal value</div>
              <div className="text-sm font-semibold text-gray-900">{customer.dealValue}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Stage</div>
              <div className="text-sm font-semibold text-gray-900">{customer.stage}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Next best channel</div>
              <div className="text-sm font-semibold text-gray-900">{customer.communicationSummary.nextBestChannel}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Last subject</div>
              <div className="text-sm font-semibold text-gray-900">{customer.emailSummary.lastSubject}</div>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-2">
            {customer.keyTopics.map((topic) => (
              <Badge key={topic} variant="outline" className="bg-purple-50 text-purple-700">
                {topic}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-gray-600">
            <div className="flex flex-wrap items-center gap-4">
              <span>Last contact: {customer.lastContact}</span>
              {customer.nextMeeting && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Next: {customer.nextMeeting}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link to={`/${userRole}/compose-email?type=customer-follow-up&company=${encodeURIComponent(customer.name)}&companyId=${customer.companyId}`}>
                <Button size="sm" variant="outline">
                  <Mail className="mr-1 h-4 w-4" />
                  Email
                </Button>
              </Link>
              <Link to={`/${userRole}/customer/${customer.id}/account-memory`}>
                <Button size="sm" variant="outline">Account Memory</Button>
              </Link>
              <Link to={`/${userRole}/customer/${customer.id}/vendor-memory`}>
                <Button size="sm" variant="outline">Vendor Memory</Button>
              </Link>
              <Link to={`/${userRole}/customer/${customer.id}`}>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <MessageSquare className="mr-1 h-4 w-4" />
                  Open Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
