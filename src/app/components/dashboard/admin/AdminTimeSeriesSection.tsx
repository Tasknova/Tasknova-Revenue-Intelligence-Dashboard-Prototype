import { TimeSeriesChartCard } from "../../shared/TimeSeriesChartCard";

interface AdminTimeSeriesSectionProps {
  revenueSeries: Array<Record<string, string | number>>;
  sentimentSeries: Array<Record<string, string | number>>;
  communicationSeries: Array<Record<string, string | number>>;
}

export function AdminTimeSeriesSection({
  revenueSeries,
  sentimentSeries,
  communicationSeries,
}: AdminTimeSeriesSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <TimeSeriesChartCard
        title="Revenue vs Target"
        description="Monthly revenue trend against the current operating plan."
        data={revenueSeries}
        seriesConfig={{
          actual: { label: "Actual", color: "#2563eb", type: "area" },
          target: { label: "Target", color: "#94a3b8", type: "line" },
        }}
      />
      <TimeSeriesChartCard
        title="Organization-Wide Sentiment"
        description="Positive trend is holding while negative signal volume keeps shrinking."
        data={sentimentSeries}
        seriesConfig={{
          positive: { label: "Positive", color: "#16a34a", type: "line" },
          neutral: { label: "Neutral", color: "#64748b", type: "line" },
          negative: { label: "Negative", color: "#dc2626", type: "line" },
        }}
      />
      <div className="xl:col-span-2">
        <TimeSeriesChartCard
          title="Unified Communication Volume"
          description="Calls, meetings, and emails in one view so activity stays connected to outcomes."
          data={communicationSeries}
          seriesConfig={{
            calls: { label: "Calls", color: "#2563eb", type: "bar" },
            meetings: { label: "Meetings", color: "#7c3aed", type: "bar" },
            emails: { label: "Emails", color: "#14b8a6", type: "bar" },
          }}
        />
      </div>
    </div>
  );
}
