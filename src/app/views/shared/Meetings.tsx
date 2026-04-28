import { Link, useLocation } from "react-router";
import { useState } from "react";
import {
  Calendar,
  Clock,
  Video,
  CheckCircle2,
  ChevronDown,
  Filter,
  Users,
  Target,
  Phone,
  Play,
  Download,
  ShieldCheck,
} from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Progress } from "../../components/ui/progress";

const myMeetings = {
  upcoming: [
    { id: "1", date: "Apr 28", time: "10:00 AM", title: "Discovery - Acme Corp", participant: "Sarah Johnson, CFO", duration: "45 mins", type: "Discovery", dealValue: "$85K", priority: "high", recordingStatus: "Auto-record armed", consentStatus: "Disclosure shown" },
    { id: "2", date: "Apr 28", time: "2:00 PM", title: "Demo - TechStart", participant: "Michael Chen, CTO", duration: "60 mins", type: "Demo", dealValue: "$125K", priority: "high", recordingStatus: "Ready on join", consentStatus: "Consent prompt queued" },
    { id: "3", date: "Apr 29", time: "9:00 AM", title: "Follow-up - GlobalTech", participant: "Emma Davis", duration: "30 mins", type: "Follow-up", dealValue: "$45K", priority: "medium", recordingStatus: "Manual start", consentStatus: "Disclosure shown" },
  ],
  past: [
    { id: "4", date: "Apr 27", time: "3:00 PM", title: "Sales Pitch - Beta Corp", participant: "Robert Taylor", duration: "42 mins", outcome: "Qualified", score: 87, sentiment: "positive", dealValue: "$95K", hasRecording: true, recordingStatus: "Recording ready", consentStatus: "Consent logged" },
    { id: "5", date: "Apr 26", time: "2:00 PM", title: "Demo - CloudVista", participant: "David Brown, CTO", duration: "55 mins", outcome: "Interested", score: 91, sentiment: "positive", dealValue: "$145K", hasRecording: true, recordingStatus: "Recording ready", consentStatus: "Consent logged" },
    { id: "6", date: "Apr 25", time: "1:00 PM", title: "Pricing Discussion - Vertex", participant: "Maria Rodriguez, CFO", duration: "38 mins", outcome: "Negotiating", score: 82, sentiment: "positive", dealValue: "$168K", hasRecording: true, recordingStatus: "Processing", consentStatus: "Consent logged" },
  ],
};

const teamMeetings = {
  upcoming: [
    { id: "7", date: "Apr 28", time: "11:00 AM", title: "Discovery - Quantum Systems", participant: "Thomas Anderson", rep: "Jordan Lee", duration: "40 mins", type: "Discovery", dealValue: "$112K", recordingStatus: "Auto-record armed", consentStatus: "Disclosure shown" },
    { id: "8", date: "Apr 28", time: "3:00 PM", title: "Demo - Fusion Corp", participant: "Rachel Kim", rep: "Morgan Smith", duration: "50 mins", type: "Demo", dealValue: "$97K", recordingStatus: "Ready on join", consentStatus: "Consent prompt queued" },
  ],
  past: [
    { id: "9", date: "Apr 27", time: "10:00 AM", title: "Cold Call - Summit Tech", participant: "Kevin Lee", rep: "Casey Johnson", duration: "15 mins", outcome: "Not Interested", score: 45, sentiment: "negative", dealValue: "$0", hasRecording: false, recordingStatus: "No recording", consentStatus: "No consent needed" },
    { id: "10", date: "Apr 26", time: "11:00 AM", title: "Demo - Nexus Digital", participant: "Amanda Green", rep: "Jordan Lee", duration: "48 mins", outcome: "Proposal Sent", score: 78, sentiment: "positive", dealValue: "$78K", hasRecording: true, recordingStatus: "Recording ready", consentStatus: "Consent logged" },
  ],
};

export function Meetings() {
  const [activeTab, setActiveTab] = useState("my");
  const [timeFilter, setTimeFilter] = useState("upcoming");
  const location = useLocation();
  const basePath = location.pathname.split("/")[1] || "rep";

  const renderMeetingCard = (meeting: any, isPast = false) => (
    <Card
      key={meeting.id}
      className="border border-gray-200 p-4 transition-all hover:border-gray-300 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-4">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-lg ${
              isPast ? "bg-gray-100" : meeting.priority === "high" ? "bg-red-50" : "bg-blue-50"
            }`}
          >
            {isPast ? (
              <Phone className="h-6 w-6 text-gray-600" />
            ) : (
              <Video className={`h-6 w-6 ${meeting.priority === "high" ? "text-red-600" : "text-blue-600"}`} />
            )}
          </div>

          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Link
                to={`/${basePath}/meeting/${meeting.id}${isPast && meeting.hasRecording ? "/recording" : ""}`}
                className="text-sm font-semibold text-gray-900 transition-colors hover:text-blue-600"
              >
                {meeting.title}
              </Link>
              {meeting.type && (
                <Badge variant="outline" className="border-gray-300 bg-white text-xs capitalize">
                  {meeting.type}
                </Badge>
              )}
              {meeting.outcome && (
                <Badge
                  className={`border-0 text-xs ${
                    meeting.sentiment === "positive"
                      ? "bg-green-100 text-green-700"
                      : meeting.sentiment === "negative"
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <CheckCircle2 className="mr-0.5 h-3 w-3" />
                  {meeting.outcome}
                </Badge>
              )}
              {meeting.recordingStatus && (
                <Badge className="bg-blue-100 text-blue-700">{meeting.recordingStatus}</Badge>
              )}
              {meeting.consentStatus && (
                <Badge className="bg-green-100 text-green-700">
                  <ShieldCheck className="mr-1 h-3 w-3" />
                  {meeting.consentStatus}
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {meeting.date} • {meeting.time}
              </span>
              <span>{meeting.duration}</span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                {meeting.participant}
              </span>
              {meeting.rep && <span className="font-medium text-blue-600">By {meeting.rep}</span>}
              {meeting.dealValue && meeting.dealValue !== "$0" && (
                <span className="flex items-center gap-1 font-semibold text-blue-600">
                  <Target className="h-3.5 w-3.5" />
                  {meeting.dealValue}
                </span>
              )}
            </div>

            {meeting.hasRecording && (
              <div className="mt-3 border-t border-gray-200 pt-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Link to={`/${basePath}/meeting/${meeting.id}/recording`}>
                    <Button size="sm" variant="outline" className="h-7 text-xs">
                      <Play className="mr-1 h-3 w-3" />
                      Review Recording
                    </Button>
                  </Link>
                  <Button size="sm" variant="outline" className="h-7 text-xs">
                    <Download className="mr-1 h-3 w-3" />
                    Download
                  </Button>
                  <span className="text-xs text-gray-500">
                    Transcript, summary, and consent trail available
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {isPast && meeting.score && (
            <div className="text-center">
              <div
                className={`text-3xl font-bold ${
                  meeting.score >= 85
                    ? "text-green-600"
                    : meeting.score >= 70
                    ? "text-blue-600"
                    : "text-yellow-600"
                }`}
              >
                {meeting.score}
              </div>
              <div className="mb-1 text-xs text-gray-500">Score</div>
              <Progress value={meeting.score} className="h-1.5 w-20" />
            </div>
          )}

          {!isPast ? (
            <Link to={`/${basePath}/call/${meeting.id}`}>
              <Button className="h-8 bg-blue-600 text-xs hover:bg-blue-700">
                <Video className="mr-1.5 h-3.5 w-3.5" />
                Join Call
              </Button>
            </Link>
          ) : (
            <Link to={`/${basePath}/meeting/${meeting.id}/recording`}>
              <Button variant="outline" className="h-7 text-xs">
                Review Details
              </Button>
            </Link>
          )}
        </div>
      </div>
    </Card>
  );

  return (
    <div className="mx-auto max-w-[1600px] p-6">
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-gray-900">Meetings</h1>
        <p className="mt-1 text-sm text-gray-600">
          Manage conversations, recordings, and consent-aware review flows.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList className="h-auto rounded-none border-b border-gray-200 bg-white p-0">
          <TabsTrigger value="my" className="rounded-none px-6 py-3 text-sm data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent">
            My Meetings
          </TabsTrigger>
          <TabsTrigger value="team" className="rounded-none px-6 py-3 text-sm data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent">
            Team Meetings
          </TabsTrigger>
          <TabsTrigger value="all" className="rounded-none px-6 py-3 text-sm data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent">
            All Meetings
          </TabsTrigger>
          <TabsTrigger value="shared" className="rounded-none px-6 py-3 text-sm data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent">
            Shared with Me
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant={timeFilter === "upcoming" ? "default" : "outline"}
            size="sm"
            onClick={() => setTimeFilter("upcoming")}
            className={timeFilter === "upcoming" ? "bg-blue-600 hover:bg-blue-700" : ""}
          >
            Upcoming
          </Button>
          <Button
            variant={timeFilter === "past" ? "default" : "outline"}
            size="sm"
            onClick={() => setTimeFilter("past")}
            className={timeFilter === "past" ? "bg-blue-600 hover:bg-blue-700" : ""}
          >
            Past
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="cursor-pointer bg-white text-xs text-gray-700 hover:border-blue-600">
            Date range <ChevronDown className="ml-1 h-3 w-3" />
          </Badge>
          <Badge variant="outline" className="cursor-pointer bg-white text-xs text-gray-700 hover:border-blue-600">
            Recording status <ChevronDown className="ml-1 h-3 w-3" />
          </Badge>
          <Badge variant="outline" className="cursor-pointer bg-white text-xs text-gray-700 hover:border-blue-600">
            Consent <ChevronDown className="ml-1 h-3 w-3" />
          </Badge>
          <Button variant="outline" size="sm" className="h-8 text-xs">
            <Filter className="mr-2 h-4 w-4" />
            More Filters
          </Button>
        </div>
      </div>

      <Tabs value={activeTab}>
        <TabsContent value="my" className="mt-0 space-y-3">
          {timeFilter === "upcoming"
            ? myMeetings.upcoming.map((meeting) => renderMeetingCard(meeting))
            : myMeetings.past.map((meeting) => renderMeetingCard(meeting, true))}
        </TabsContent>

        <TabsContent value="team" className="mt-0 space-y-3">
          {timeFilter === "upcoming"
            ? teamMeetings.upcoming.map((meeting) => renderMeetingCard(meeting))
            : teamMeetings.past.map((meeting) => renderMeetingCard(meeting, true))}
        </TabsContent>

        <TabsContent value="all" className="mt-0 space-y-3">
          {timeFilter === "upcoming"
            ? [...myMeetings.upcoming, ...teamMeetings.upcoming].map((meeting) => renderMeetingCard(meeting))
            : [...myMeetings.past, ...teamMeetings.past].map((meeting) => renderMeetingCard(meeting, true))}
        </TabsContent>

        <TabsContent value="shared" className="mt-0">
          <Card className="p-12 text-center">
            <Users className="mx-auto mb-4 h-16 w-16 text-gray-300" />
            <p className="mb-2 text-gray-600">No shared meetings</p>
            <p className="text-sm text-gray-500">Meetings shared with you will appear here</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
