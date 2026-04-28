import { useMemo, useState } from "react";
import { Filter, Users } from "lucide-react";
import { CustomerListCard } from "../../components/customers/CustomerListCard";
import { CustomerSegmentTabs } from "../../components/customers/CustomerSegmentTabs";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { customerStats, customers } from "../../data/customers-data";

export function Customers() {
  const [segment, setSegment] = useState<"lead" | "active" | "onboarded">("active");
  const [scope, setScope] = useState<"my" | "team" | "all">("my");
  const userRole = localStorage.getItem("userRole") || "rep";

  const myOwner = userRole === "manager" ? "Jordan Smith" : userRole === "admin" ? "" : "Alex Rivera";

  const counts = useMemo(
    () => ({
      lead: customers.filter((customer) => customer.segment === "lead").length,
      active: customers.filter((customer) => customer.segment === "active").length,
      onboarded: customers.filter((customer) => customer.segment === "onboarded").length,
    }),
    [],
  );

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const segmentMatch = customer.segment === segment;
      const scopeMatch =
        scope === "all"
          ? true
          : scope === "my"
          ? myOwner
            ? customer.owner === myOwner
            : true
          : myOwner
          ? customer.owner !== myOwner
          : true;

      return segmentMatch && scopeMatch;
    });
  }, [segment, scope, myOwner]);

  return (
    <div className="flex-1 bg-gray-50">
      <div className="sticky top-0 z-10 border-b border-gray-200 bg-white">
        <div className="px-8 py-6">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Customer Intelligence</h1>
              <p className="mt-1 text-sm text-gray-600">
                Account memory, communication context, and vendor signals in one operating view.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Users className="mr-2 h-4 w-4" />
                Add Customer
              </Button>
            </div>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-4">
            {customerStats.map((stat) => (
              <Card key={stat.label} className="border border-gray-200 bg-gray-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <p className="mt-1 text-sm text-gray-600">{stat.label}</p>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      stat.trend === "up"
                        ? "border-green-200 bg-green-50 text-green-700"
                        : "border-blue-200 bg-blue-50 text-blue-700"
                    }
                  >
                    {stat.change}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>

          <CustomerSegmentTabs
            segment={segment}
            scope={scope}
            counts={counts}
            onSegmentChange={setSegment}
            onScopeChange={setScope}
          />
        </div>
      </div>

      <div className="border-b border-gray-200 bg-white px-8 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="cursor-pointer border-gray-300 bg-white text-gray-700 hover:border-blue-600">
            Health Score
          </Badge>
          <Badge variant="outline" className="cursor-pointer border-gray-300 bg-white text-gray-700 hover:border-blue-600">
            Industry
          </Badge>
          <Badge variant="outline" className="cursor-pointer border-gray-300 bg-white text-gray-700 hover:border-blue-600">
            Deal Stage
          </Badge>
          <Badge variant="outline" className="cursor-pointer border-gray-300 bg-white text-gray-700 hover:border-blue-600">
            Vendor Risk
          </Badge>
        </div>
      </div>

      <div className="space-y-4 px-8 py-6">
        {filteredCustomers.map((customer) => (
          <CustomerListCard key={customer.id} customer={customer} userRole={userRole} />
        ))}
        {!filteredCustomers.length && (
          <Card className="border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-600">
            No customers match this segment and scope yet.
          </Card>
        )}
      </div>
    </div>
  );
}
