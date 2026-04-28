import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../../ui/sheet";
import { Button } from "../../ui/button";

export interface MetricDetail {
  id: string;
  title: string;
  description: string;
  highlight: string;
  actionLabel: string;
  actionHref: string;
  rows: Array<{
    label: string;
    value: string;
    note: string;
  }>;
}

interface MetricDetailSheetProps {
  open: boolean;
  metric?: MetricDetail;
  onOpenChange: (open: boolean) => void;
  userRole: string;
}

export function MetricDetailSheet({
  open,
  metric,
  onOpenChange,
  userRole,
}: MetricDetailSheetProps) {
  if (!metric) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[560px] sm:max-w-[560px]">
        <SheetHeader className="border-b border-gray-200 px-6 py-5">
          <SheetTitle className="text-lg text-gray-900">{metric.title}</SheetTitle>
          <SheetDescription className="text-sm text-gray-600">
            {metric.description}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="mb-5 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
            {metric.highlight}
          </div>
          <div className="space-y-3">
            {metric.rows.map((row) => (
              <div key={row.label} className="rounded-lg border border-gray-200 bg-white p-4">
                <div className="mb-1 flex items-center justify-between gap-3">
                  <div className="text-sm font-medium text-gray-900">{row.label}</div>
                  <div className="text-sm font-semibold text-gray-900">{row.value}</div>
                </div>
                <p className="text-xs text-gray-600">{row.note}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-200 p-6">
          <Link to={`/${userRole}${metric.actionHref}`} onClick={() => onOpenChange(false)}>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              {metric.actionLabel}
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
