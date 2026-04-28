import { Link } from "react-router";
import { Mail, ShieldAlert } from "lucide-react";
import type { VendorMemory } from "../../data/customers-data";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

interface VendorMemoryPanelProps {
  memory: VendorMemory;
  competitors: string[];
  userRole: string;
  customerId: string;
}

export function VendorMemoryPanel({
  memory,
  competitors,
  userRole,
  customerId,
}: VendorMemoryPanelProps) {
  return (
    <div className="space-y-6">
      <Card className="border border-gray-200 bg-white p-6">
        <div className="mb-3 flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-amber-600" />
          <h3 className="text-sm font-semibold text-gray-900">Vendor Memory</h3>
        </div>
        <p className="text-sm text-gray-700">{memory.summary}</p>
      </Card>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card className="border border-gray-200 bg-white p-6">
          <h4 className="mb-3 text-sm font-semibold text-gray-900">Incumbent tools</h4>
          <div className="flex flex-wrap gap-2">
            {memory.incumbentTools.map((tool) => (
              <Badge key={tool} variant="outline">{tool}</Badge>
            ))}
          </div>
        </Card>
        <Card className="border border-gray-200 bg-white p-6">
          <h4 className="mb-3 text-sm font-semibold text-gray-900">Competitor mentions</h4>
          <div className="flex flex-wrap gap-2">
            {competitors.length ? competitors.map((competitor) => (
              <Badge key={competitor} className="bg-red-100 text-red-700">{competitor}</Badge>
            )) : <span className="text-sm text-gray-600">No competitors captured.</span>}
          </div>
        </Card>
      </div>
      <Card className="border border-gray-200 bg-white p-6">
        <h4 className="mb-3 text-sm font-semibold text-gray-900">Competitive Notes</h4>
        <div className="space-y-4 text-sm text-gray-700">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">Procurement posture</div>
            <p className="mt-1">{memory.procurementPosture}</p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">Renewal risk</div>
            <p className="mt-1">{memory.renewalRisk}</p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">Implementation notes</div>
            <ul className="mt-1 space-y-2">
              {memory.implementationNotes.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-5">
          <Link to={`/${userRole}/compose-email?type=memory-follow-up&companyId=${customerId}&memoryType=vendor`}>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Mail className="mr-2 h-4 w-4" />
              Draft Competitive Follow-up
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
