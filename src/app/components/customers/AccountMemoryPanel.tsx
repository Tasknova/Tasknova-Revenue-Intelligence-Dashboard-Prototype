import { Link } from "react-router";
import { ArrowRight, Mail } from "lucide-react";
import type { AccountMemory } from "../../data/customers-data";
import { Card } from "../ui/card";
import { Button } from "../ui/button";

interface AccountMemoryPanelProps {
  memory: AccountMemory;
  userRole: string;
  customerId: string;
}

export function AccountMemoryPanel({ memory, userRole, customerId }: AccountMemoryPanelProps) {
  return (
    <div className="space-y-6">
      <Card className="border border-gray-200 bg-white p-6">
        <h3 className="text-sm font-semibold text-gray-900">Account Memory</h3>
        <p className="mt-2 text-sm text-gray-700">{memory.summary}</p>
      </Card>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card className="border border-gray-200 bg-white p-6">
          <h4 className="mb-3 text-sm font-semibold text-gray-900">Goals</h4>
          <ul className="space-y-2 text-sm text-gray-700">
            {memory.goals.map((goal) => (
              <li key={goal}>• {goal}</li>
            ))}
          </ul>
        </Card>
        <Card className="border border-gray-200 bg-white p-6">
          <h4 className="mb-3 text-sm font-semibold text-gray-900">Preferences</h4>
          <ul className="space-y-2 text-sm text-gray-700">
            {memory.preferences.map((preference) => (
              <li key={preference}>• {preference}</li>
            ))}
          </ul>
        </Card>
      </div>
      <Card className="border border-gray-200 bg-white p-6">
        <h4 className="mb-3 text-sm font-semibold text-gray-900">Next Best Actions</h4>
        <div className="space-y-3">
          {memory.nextBestActions.map((action) => (
            <div key={action} className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <span className="text-sm text-gray-800">{action}</span>
              <ArrowRight className="h-4 w-4 text-gray-400" />
            </div>
          ))}
        </div>
        <div className="mt-5">
          <Link to={`/${userRole}/compose-email?type=memory-follow-up&companyId=${customerId}&memoryType=account`}>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Mail className="mr-2 h-4 w-4" />
              Draft Account Follow-up
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
