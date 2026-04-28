import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";

interface CustomerSegmentTabsProps {
  segment: "lead" | "active" | "onboarded";
  scope: "my" | "team" | "all";
  counts: Record<"lead" | "active" | "onboarded", number>;
  onSegmentChange: (value: "lead" | "active" | "onboarded") => void;
  onScopeChange: (value: "my" | "team" | "all") => void;
}

export function CustomerSegmentTabs({
  segment,
  scope,
  counts,
  onSegmentChange,
  onScopeChange,
}: CustomerSegmentTabsProps) {
  return (
    <div className="flex flex-col gap-4">
      <Tabs value={segment} onValueChange={(value) => onSegmentChange(value as "lead" | "active" | "onboarded")}>
        <TabsList className="h-auto rounded-none border-b-0 bg-transparent p-0">
          <TabsTrigger value="lead" className="rounded-none px-4 data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent">
            Leads ({counts.lead})
          </TabsTrigger>
          <TabsTrigger value="active" className="rounded-none px-4 data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent">
            Active ({counts.active})
          </TabsTrigger>
          <TabsTrigger value="onboarded" className="rounded-none px-4 data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent">
            Onboarded ({counts.onboarded})
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="flex items-center gap-2">
        {(["my", "team", "all"] as const).map((scopeOption) => (
          <Button
            key={scopeOption}
            variant={scope === scopeOption ? "default" : "outline"}
            size="sm"
            className={scope === scopeOption ? "bg-blue-600 hover:bg-blue-700" : ""}
            onClick={() => onScopeChange(scopeOption)}
          >
            {scopeOption === "my" ? "My" : scopeOption === "team" ? "Team" : "All"}
          </Button>
        ))}
      </div>
    </div>
  );
}
