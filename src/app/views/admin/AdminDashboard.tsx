import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  Activity,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  TrendingDown,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import { AdminDashboardHeader } from "../../components/dashboard/admin/AdminDashboardHeader";
import { AdminKpiGrid } from "../../components/dashboard/admin/AdminKpiGrid";
import { AdminMetricDrilldownSheet } from "../../components/dashboard/admin/AdminMetricDrilldownSheet";
import { AdminTimeSeriesSection } from "../../components/dashboard/admin/AdminTimeSeriesSection";
import { RecordingExperienceCard } from "../../components/dashboard/admin/RecordingExperienceCard";
import { UnifiedCommunicationSection } from "../../components/dashboard/admin/UnifiedCommunicationSection";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { activities } from "../../data/activities-data";
import {
  communicationSeries,
  dashboardMetrics,
  followUps,
  managerPerformance,
  metricDrilldowns,
  recordingSummary,
  revenueSeries,
  secondaryDashboardMetrics,
  secondaryMetricDrilldowns,
  sentimentSeries,
  todaysAgenda,
  todaysTasks,
} from "../../data/admin-dashboard-data";

export function AdminDashboard() {
  const navigate = useNavigate();
  const [mainTab, setMainTab] = useState<"overview" | "managers">("overview");
  const [selectedMetricId, setSelectedMetricId] = useState<string | null>(null);
  const [taskFilter, setTaskFilter] = useState<"all" | "todo" | "in-progress" | "completed">("all");
  const userRole = localStorage.getItem("userRole") || "admin";

  const selectedMetric = useMemo(
    () =>
      [...metricDrilldowns, ...secondaryMetricDrilldowns].find(
        (metric) => metric.id === selectedMetricId,
      ),
    [selectedMetricId],
  );

  const activeTasks = todaysTasks.filter((task) =>
    taskFilter === "all" ? true : task.status === taskFilter,
  );
  const todoCount = todaysTasks.filter((task) => task.status === "todo").length;
  const inProgressCount = todaysTasks.filter((task) => task.status === "in-progress").length;

  const recentActivities = activities
    .filter((activity) => activity.companyId !== "internal")
    .slice(0, 4);

  const activitySummary = {
    calls: activities.filter((activity) => activity.type === "call").length,
    meetings: activities.filter((activity) => activity.type === "meeting").length,
    emails: activities.filter((activity) => activity.type === "email").length,
    followUpsRecommended: activities.filter((activity) => activity.followUpRecommended).length,
  };

  const summaryText = `Friday, February 27, 2026 • ${todaysAgenda.length} meetings • ${
    todoCount + inProgressCount
  } urgent tasks`;

  return (
    <div className="flex-1 overflow-auto bg-gray-50">
      <div className="mx-auto max-w-[1440px]">
        <AdminDashboardHeader
          userName="Michael"
          summaryText={summaryText}
          onViewManagers={() => setMainTab("managers")}
          onExport={() => navigate("/admin/reports")}
        />

        {mainTab === "overview" ? (
          <div className="space-y-6 px-8 py-6">
            <AdminKpiGrid metrics={dashboardMetrics} onMetricSelect={setSelectedMetricId} />

            <section>
              <div className="mb-3">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Secondary Metrics
                </h2>
              </div>
              <AdminKpiGrid
                metrics={secondaryDashboardMetrics}
                onMetricSelect={setSelectedMetricId}
              />
            </section>

            <AdminTimeSeriesSection
              revenueSeries={revenueSeries}
              sentimentSeries={sentimentSeries}
              communicationSeries={communicationSeries}
            />

            <UnifiedCommunicationSection
              activitySummary={activitySummary}
              recentActivities={recentActivities}
              userRole={userRole}
            />

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <RecordingExperienceCard
                recordingSummary={recordingSummary}
                onOpenSettings={() => navigate(`/${userRole}/settings`)}
                onOpenMeeting={() => navigate(`/${userRole}/meeting/3/recording`)}
              />

              <Card className="border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold text-gray-900">Today&apos;s Schedule</h2>
                    <p className="mt-1 text-xs text-gray-600">
                      High-context meetings and leadership syncs
                    </p>
                  </div>
                  <Link to={`/${userRole}/calendar`}>
                    <Button variant="outline" size="sm" className="h-8 text-xs">
                      View Calendar
                    </Button>
                  </Link>
                </div>
                <div className="space-y-3">
                  {todaysAgenda.map((meeting) => (
                    <div key={meeting.id} className="rounded-lg border border-gray-200 p-4">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold text-gray-900">{meeting.title}</div>
                        <Badge className="bg-blue-100 text-blue-700">{meeting.duration}</Badge>
                      </div>
                      <div className="mb-2 flex items-center gap-4 text-xs text-gray-600">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {meeting.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" />
                          {meeting.type}
                        </span>
                        {meeting.dealValue && (
                          <span className="flex items-center gap-1 font-medium text-blue-600">
                            <DollarSign className="h-3.5 w-3.5" />
                            {meeting.dealValue}
                          </span>
                        )}
                      </div>
                      <div className="mb-3 flex flex-wrap gap-2">
                        {meeting.focusAreas.map((area) => (
                          <Badge key={area} variant="outline">
                            {area}
                          </Badge>
                        ))}
                      </div>
                      <Link to={`/${userRole}/meeting/${meeting.id}`}>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <Video className="mr-1.5 h-3.5 w-3.5" />
                          Review Meeting Flow
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.85fr_1.15fr]">
              <Card className="border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold text-gray-900">Priority Follow-ups</h2>
                    <p className="mt-1 text-xs text-gray-600">
                      Team-level moments that need a decision or intervention.
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  {followUps.map((followUp) => (
                    <div key={followUp.id} className="rounded-lg border border-gray-200 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Badge
                          className={
                            followUp.priority === "urgent"
                              ? "bg-red-100 text-red-700"
                              : followUp.priority === "high"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-blue-100 text-blue-700"
                          }
                        >
                          {followUp.priority}
                        </Badge>
                        <Badge variant="outline">Due {followUp.dueDate}</Badge>
                      </div>
                      <div className="text-sm font-semibold text-gray-900">{followUp.department}</div>
                      {followUp.manager && (
                        <div className="mt-1 text-xs text-gray-600">{followUp.manager}</div>
                      )}
                      <p className="mt-3 text-sm text-gray-700">{followUp.task}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-900">{followUp.value}</span>
                        <Button size="sm" variant="outline">
                          {followUp.action}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold text-gray-900">Today&apos;s Tasks</h2>
                    <p className="mt-1 text-xs text-gray-600">
                      Keep the dashboard minimal and push detail into dedicated workflows.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {(["all", "todo", "in-progress", "completed"] as const).map((filter) => (
                      <Button
                        key={filter}
                        variant={taskFilter === filter ? "default" : "outline"}
                        size="sm"
                        className={taskFilter === filter ? "bg-blue-600 hover:bg-blue-700" : ""}
                        onClick={() => setTaskFilter(filter)}
                      >
                        {filter}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
                  {activeTasks.map((task) => (
                    <div key={task.id} className="rounded-lg border border-gray-200 p-4">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <div className="text-sm font-medium text-gray-900">{task.title}</div>
                        <Badge
                          className={
                            task.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : task.status === "in-progress"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-700"
                          }
                        >
                          {task.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>{task.department || "Cross-functional"}</span>
                        <span>{task.dueTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card className="border border-gray-200 bg-white p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-gray-900">
                    Manager Performance and Coaching Effectiveness
                  </h2>
                  <p className="mt-1 text-xs text-gray-600">
                    Productivity, quota progress, and coaching outcomes by team.
                  </p>
                </div>
                <Link to={`/${userRole}/analytics`}>
                  <Button variant="outline" size="sm" className="h-8 text-xs">
                    Open Analytics
                  </Button>
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-gray-200 bg-gray-50">
                    <tr>
                      {[
                        "Manager",
                        "Team Size",
                        "Calls",
                        "Answer Rate",
                        "Quota",
                        "Revenue",
                        "Coaching",
                        "Impact",
                        "Status",
                      ].map((label) => (
                        <th key={label} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600">
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {managerPerformance.map((manager) => (
                      <tr key={manager.manager} className="hover:bg-gray-50">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
                              {manager.avatar}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{manager.manager}</div>
                              <div className="text-xs text-gray-500">{manager.department}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">{manager.teamSize}</td>
                        <td className="px-4 py-4 text-sm text-gray-700">
                          {manager.teamCallsMade} / {manager.teamCallsAnswered}
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                          {manager.teamAnswerRate}%
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                          {manager.teamQuotaAttainment}%
                        </td>
                        <td className="px-4 py-4 text-sm text-blue-600">{manager.teamRevenue}</td>
                        <td className="px-4 py-4 text-sm text-gray-700">
                          {manager.oneOnOneSessions} • {manager.avgCoachingFrequency}
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                          {manager.coachingImpactScore}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <Badge
                              className={
                                manager.status === "exceeding"
                                  ? "bg-green-100 text-green-700"
                                  : manager.status === "on-target"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-amber-100 text-amber-700"
                              }
                            >
                              {manager.status}
                            </Badge>
                            {manager.trend === "up" ? (
                              <TrendingUp className="h-4 w-4 text-green-600" />
                            ) : manager.trend === "down" ? (
                              <TrendingDown className="h-4 w-4 text-red-600" />
                            ) : (
                              <Activity className="h-4 w-4 text-gray-500" />
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        ) : (
          <div className="space-y-6 px-8 py-6">
            <Card className="border border-gray-200 bg-white p-6">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" className="h-8" onClick={() => setMainTab("overview")}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                  </Button>
                  <div>
                    <h2 className="text-sm font-semibold text-gray-900">Manager Forecasts</h2>
                    <p className="mt-1 text-xs text-gray-600">
                      Quick review of quota, pipeline, and coaching effectiveness.
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                {managerPerformance.map((manager) => (
                  <Card key={manager.manager} className="border border-gray-200 bg-gray-50 p-5">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                        {manager.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{manager.manager}</div>
                        <div className="text-xs text-gray-600">{manager.department}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-lg bg-white p-3">
                        <div className="text-xs text-gray-500">Quota</div>
                        <div className="mt-1 font-semibold text-gray-900">{manager.teamQuotaAttainment}%</div>
                      </div>
                      <div className="rounded-lg bg-white p-3">
                        <div className="text-xs text-gray-500">Revenue</div>
                        <div className="mt-1 font-semibold text-gray-900">{manager.teamRevenue}</div>
                      </div>
                      <div className="rounded-lg bg-white p-3">
                        <div className="text-xs text-gray-500">Meetings</div>
                        <div className="mt-1 font-semibold text-gray-900">{manager.teamMeetingsScheduled}</div>
                      </div>
                      <div className="rounded-lg bg-white p-3">
                        <div className="text-xs text-gray-500">Emails</div>
                        <div className="mt-1 font-semibold text-gray-900">{manager.teamEmailsSent}</div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </div>
        )}

        <AdminMetricDrilldownSheet
          open={!!selectedMetric}
          metric={selectedMetric}
          onOpenChange={(open) => {
            if (!open) setSelectedMetricId(null);
          }}
          userRole={userRole}
        />
      </div>
    </div>
  );
}
