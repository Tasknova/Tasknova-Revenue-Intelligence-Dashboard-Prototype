import { ArrowUpRight, BarChart3, DollarSign, Sparkles, Target, Users } from "lucide-react";
import { Card } from "../../ui/card";
import type { DashboardMetric } from "../../../data/admin-dashboard-data";

interface AdminKpiGridProps {
  metrics: DashboardMetric[];
  onMetricSelect: (metricId: string) => void;
}

const accentStyles = {
  blue: "bg-blue-50 border-blue-200 text-blue-600",
  green: "bg-green-50 border-green-200 text-green-600",
  purple: "bg-purple-50 border-purple-200 text-purple-600",
  amber: "bg-amber-50 border-amber-200 text-amber-600",
};

const icons = {
  revenue: DollarSign,
  quota: Target,
  adoption: Users,
  "ai-roi": Sparkles,
};

export function AdminKpiGrid({ metrics, onMetricSelect }: AdminKpiGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = icons[metric.id as keyof typeof icons] || BarChart3;
        return (
          <button key={metric.id} onClick={() => onMetricSelect(metric.id)} className="text-left">
            <Card className="h-full border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md">
              <div className="mb-4 flex items-start justify-between">
                <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  {metric.label}
                </span>
                <div className={`rounded-lg border p-2 ${accentStyles[metric.accent]}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mb-1 text-3xl font-semibold text-gray-900">{metric.value}</div>
              <p className="mb-3 text-sm text-gray-600">{metric.subtitle}</p>
              <div className="flex items-center justify-between text-xs">
                <span
                  className={
                    metric.trendDirection === "down" ? "text-red-600" : "text-green-600"
                  }
                >
                  {metric.trend}
                </span>
                <span className="inline-flex items-center gap-1 text-gray-500">
                  Explore
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
