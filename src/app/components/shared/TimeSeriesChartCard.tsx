import { Card } from "../ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../ui/chart";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";

type SeriesConfig = {
  [key: string]: {
    label: string;
    color: string;
    type?: "line" | "area" | "bar";
  };
};

interface TimeSeriesChartCardProps {
  title: string;
  description: string;
  data: Array<Record<string, string | number>>;
  seriesConfig: SeriesConfig;
  xKey?: string;
}

export function TimeSeriesChartCard({
  title,
  description,
  data,
  seriesConfig,
  xKey = "month",
}: TimeSeriesChartCardProps) {
  const chartConfig = Object.entries(seriesConfig).reduce((acc, [key, value]) => {
    acc[key] = { label: value.label, color: value.color };
    return acc;
  }, {} as ChartConfig);

  const seriesEntries = Object.entries(seriesConfig);
  const hasBar = seriesEntries.some(([, config]) => config.type === "bar");
  const hasArea = seriesEntries.some(([, config]) => config.type === "area");

  const renderSeries = () =>
    seriesEntries.map(([key, config]) => {
      if (config.type === "bar") {
        return <Bar key={key} dataKey={key} fill={config.color} radius={[4, 4, 0, 0]} />;
      }

      if (config.type === "area") {
        return (
          <Area
            key={key}
            dataKey={key}
            type="monotone"
            fill={config.color}
            stroke={config.color}
            fillOpacity={0.16}
            strokeWidth={2}
          />
        );
      }

      return (
        <Line
          key={key}
          dataKey={key}
          type="monotone"
          stroke={config.color}
          strokeWidth={2.5}
          dot={false}
        />
      );
    });

  const ChartComponent = hasBar ? BarChart : hasArea ? AreaChart : LineChart;

  return (
    <Card className="border border-gray-200 bg-white p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        <p className="mt-1 text-xs text-gray-600">{description}</p>
      </div>
      <ChartContainer config={chartConfig} className="h-[240px] w-full">
        <ChartComponent data={data} margin={{ left: 4, right: 8, top: 8, bottom: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis
            dataKey={xKey}
            tickLine={false}
            axisLine={false}
            tickMargin={10}
          />
          <YAxis tickLine={false} axisLine={false} width={30} />
          <ChartTooltip content={<ChartTooltipContent />} />
          {renderSeries()}
        </ChartComponent>
      </ChartContainer>
    </Card>
  );
}
