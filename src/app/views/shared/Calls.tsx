import { useMemo, useState } from "react";
import {
  Building2,
  Calendar,
  Clock,
  Download,
  Filter,
  Mail,
  MoreVertical,
  Phone,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  Play,
  Search,
  Star,
  User,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Link, useLocation } from "react-router";

const calls = [
  {
    id: "1",
    type: "outgoing",
    contact: "Sarah Johnson",
    company: "Acme Corp",
    companyId: "1",
    duration: "12:34",
    date: "Apr 20, 2026",
    time: "10:45 AM",
    status: "completed",
    recorded: true,
    sentiment: "Positive",
    topics: ["Pricing", "Demo", "Next Steps"],
    score: 85,
  },
  {
    id: "2",
    type: "incoming",
    contact: "Michael Chen",
    company: "TechStart",
    companyId: "2",
    duration: "8:12",
    date: "Apr 20, 2026",
    time: "9:20 AM",
    status: "completed",
    recorded: true,
    sentiment: "Neutral",
    topics: ["Product", "Timeline"],
    score: 72,
  },
  {
    id: "3",
    type: "missed",
    contact: "Emma Davis",
    company: "GlobalTech",
    companyId: "3",
    duration: "0:00",
    date: "Apr 19, 2026",
    time: "4:15 PM",
    status: "missed",
    recorded: false,
    sentiment: null,
    topics: [],
    score: null,
  },
  {
    id: "4",
    type: "outgoing",
    contact: "James Wilson",
    company: "DataFlow",
    companyId: "4",
    duration: "15:47",
    date: "Apr 19, 2026",
    time: "2:30 PM",
    status: "completed",
    recorded: true,
    sentiment: "Very Positive",
    topics: ["ROI", "Integration", "Contract"],
    score: 92,
  },
  {
    id: "5",
    type: "outgoing",
    contact: "Lisa Anderson",
    company: "CloudVista",
    companyId: "6",
    duration: "6:23",
    date: "Apr 19, 2026",
    time: "11:00 AM",
    status: "completed",
    recorded: true,
    sentiment: "Positive",
    topics: ["Discovery", "Pain Points"],
    score: 78,
  },
  {
    id: "6",
    type: "incoming",
    contact: "Robert Taylor",
    company: "SecureBank",
    companyId: "7",
    duration: "10:45",
    date: "Apr 18, 2026",
    time: "3:45 PM",
    status: "completed",
    recorded: true,
    sentiment: "Neutral",
    topics: ["Support", "Feature Request"],
    score: 68,
  },
];

export function Calls() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "incoming" | "outgoing" | "missed">("all");
  const location = useLocation();
  const basePath = location.pathname.split("/")[1] || "rep";

  const filteredCalls = calls.filter((call) => {
    const matchesSearch =
      call.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
      call.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === "all" || call.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const summary = useMemo(
    () => ({
      recorded: calls.filter((call) => call.recorded).length,
      followUps: calls.filter((call) => call.sentiment?.includes("Positive")).length,
      missed: calls.filter((call) => call.type === "missed").length,
      avgScore: Math.round(
        calls.filter((call) => call.score).reduce((sum, call) => sum + (call.score || 0), 0) /
          calls.filter((call) => call.score).length,
      ),
    }),
    [],
  );

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "incoming":
        return <PhoneIncoming className="h-4 w-4 text-green-600" />;
      case "outgoing":
        return <PhoneOutgoing className="h-4 w-4 text-blue-600" />;
      case "missed":
        return <PhoneMissed className="h-4 w-4 text-red-600" />;
      default:
        return <Phone className="h-4 w-4" />;
    }
  };

  const getSentimentColor = (sentiment: string | null) => {
    if (!sentiment) return "text-gray-500";
    if (sentiment.includes("Positive")) return "text-green-600";
    if (sentiment === "Neutral") return "text-gray-600";
    return "text-red-600";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b border-gray-200 bg-white">
        <div className="px-6 py-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Calls</h1>
              <p className="mt-1 text-sm text-gray-600">View and manage call recordings with connected account actions.</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Phone className="h-4 w-4" />
                Make Call
              </Button>
            </div>
          </div>

          <div className="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
            <div className="rounded-lg bg-blue-50 p-3">
              <div className="text-xl font-semibold text-gray-900">{summary.recorded}</div>
              <div className="text-xs text-gray-600">Recorded calls</div>
            </div>
            <div className="rounded-lg bg-green-50 p-3">
              <div className="text-xl font-semibold text-gray-900">{summary.followUps}</div>
              <div className="text-xs text-gray-600">Warm follow-ups</div>
            </div>
            <div className="rounded-lg bg-red-50 p-3">
              <div className="text-xl font-semibold text-gray-900">{summary.missed}</div>
              <div className="text-xs text-gray-600">Missed calls</div>
            </div>
            <div className="rounded-lg bg-purple-50 p-3">
              <div className="text-xl font-semibold text-gray-900">{summary.avgScore}</div>
              <div className="text-xs text-gray-600">Avg score</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by contact, company, or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant={filterType === "all" ? "default" : "outline"} size="sm" onClick={() => setFilterType("all")}>
                All
              </Button>
              <Button variant={filterType === "incoming" ? "default" : "outline"} size="sm" onClick={() => setFilterType("incoming")} className="gap-1">
                <PhoneIncoming className="h-3 w-3" />
                Incoming
              </Button>
              <Button variant={filterType === "outgoing" ? "default" : "outline"} size="sm" onClick={() => setFilterType("outgoing")} className="gap-1">
                <PhoneOutgoing className="h-3 w-3" />
                Outgoing
              </Button>
              <Button variant={filterType === "missed" ? "default" : "outline"} size="sm" onClick={() => setFilterType("missed")} className="gap-1">
                <PhoneMissed className="h-3 w-3" />
                Missed
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" />
                More Filters
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                {["Type", "Contact", "Company", "Date & Time", "Duration", "Sentiment", "Topics", "Score", "Actions"].map((label) => (
                  <th key={label} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-700">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredCalls.map((call) => (
                <tr key={call.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-6 py-4">{getTypeIcon(call.type)}</td>
                  <td className="px-6 py-4">
                    <Link to={`/${basePath}/activity/${call.id}`} className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                        <User className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{call.contact}</span>
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <Link to={`/${basePath}/customer/${call.companyId}`} className="flex items-center gap-2 text-sm text-gray-700">
                      <Building2 className="h-4 w-4 text-gray-400" />
                      {call.company}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <div className="mb-0.5 flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-gray-400" />
                      {call.date}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3" />
                      {call.time}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{call.duration}</td>
                  <td className="px-6 py-4">
                    {call.sentiment ? (
                      <span className={`text-sm font-medium ${getSentimentColor(call.sentiment)}`}>{call.sentiment}</span>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {call.topics.length ? (
                        call.topics.slice(0, 2).map((topic) => (
                          <Badge key={topic} variant="secondary" className="text-xs">
                            {topic}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                      {call.topics.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{call.topics.length - 2}
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {call.score ? (
                      <div className="flex items-center gap-2">
                        <div
                          className={`text-sm font-semibold ${
                            call.score >= 85 ? "text-green-600" : call.score >= 70 ? "text-blue-600" : "text-yellow-600"
                          }`}
                        >
                          {call.score}
                        </div>
                        <div className="h-1.5 w-12 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className={`h-full ${
                              call.score >= 85 ? "bg-green-500" : call.score >= 70 ? "bg-blue-500" : "bg-yellow-500"
                            }`}
                            style={{ width: `${call.score}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                    {call.recorded && (
                        <Link to={`/${basePath}/activity/${call.id}`}>
                          <Button variant="ghost" size="sm" className="h-7 px-2">
                            <Play className="h-3 w-3" />
                          </Button>
                        </Link>
                      )}
                      <Link to={`/${basePath}/compose-email?type=customer-follow-up&company=${encodeURIComponent(call.company)}&companyId=${call.companyId}&contactName=${encodeURIComponent(call.contact)}`}>
                        <Button variant="ghost" size="sm" className="h-7 px-2">
                          <Mail className="h-3 w-3" />
                        </Button>
                      </Link>
                      <Link to={`/${basePath}/customer/${call.companyId}`}>
                        <Button variant="ghost" size="sm" className="h-7 px-2">
                          <Star className="h-3 w-3" />
                        </Button>
                      </Link>
                      <Button variant="ghost" size="sm" className="h-7 px-2">
                        <MoreVertical className="h-3 w-3" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Showing {filteredCalls.length} of {calls.length} calls
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
