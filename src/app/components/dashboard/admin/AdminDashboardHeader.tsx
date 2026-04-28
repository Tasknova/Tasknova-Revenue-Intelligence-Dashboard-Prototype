import { Download, Users } from "lucide-react";
import { Button } from "../../ui/button";

interface AdminDashboardHeaderProps {
  userName: string;
  summaryText: string;
  onViewManagers: () => void;
  onExport: () => void;
}

export function AdminDashboardHeader({
  userName,
  summaryText,
  onViewManagers,
  onExport,
}: AdminDashboardHeaderProps) {
  return (
    <div className="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <div className="px-8 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Good morning, {userName}</h1>
            <p className="mt-0.5 text-sm text-gray-600">{summaryText}</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="h-8" onClick={onViewManagers}>
              <Users className="mr-2 h-4 w-4" />
              View Managers
            </Button>
            <Button variant="outline" size="sm" className="h-8" onClick={onExport}>
              <Download className="mr-2 h-4 w-4" />
              Export Reports
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
