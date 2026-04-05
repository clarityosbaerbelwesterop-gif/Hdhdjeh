"use client";

import { TrendingUp, Target, Handshake, DollarSign, Plus, GripVertical } from "lucide-react";
import { KPICard } from "@/components/dashboard/KPICard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type DealStage = "DISCOVERY" | "QUALIFICATION" | "PROPOSAL" | "NEGOTIATION";

const stages: { key: DealStage; label: string; color: string }[] = [
  { key: "DISCOVERY", label: "Discovery", color: "bg-blue-500" },
  { key: "QUALIFICATION", label: "Qualification", color: "bg-amber-500" },
  { key: "PROPOSAL", label: "Proposal", color: "bg-violet-500" },
  { key: "NEGOTIATION", label: "Negotiation", color: "bg-emerald-500" },
];

const deals: Record<DealStage, Array<{ title: string; company: string; value: number; owner: string; avatar: string; probability: number; daysInStage: number }>> = {
  DISCOVERY: [
    { title: "ERP Migration", company: "NovaTech AG", value: 185000, owner: "Thomas B.", avatar: "TB", probability: 20, daysInStage: 5 },
    { title: "AI Analytics Suite", company: "DataFlow GmbH", value: 92000, owner: "Sarah F.", avatar: "SF", probability: 15, daysInStage: 3 },
    { title: "Cloud Transition", company: "MediCorp", value: 145000, owner: "Thomas B.", avatar: "TB", probability: 10, daysInStage: 8 },
    { title: "Consulting Paket", company: "Alpha Industries", value: 48000, owner: "Sarah F.", avatar: "SF", probability: 25, daysInStage: 2 },
  ],
  QUALIFICATION: [
    { title: "Enterprise License", company: "Siemens Digital", value: 320000, owner: "Thomas B.", avatar: "TB", probability: 40, daysInStage: 12 },
    { title: "Supply Chain Module", company: "LogiPro Solutions", value: 78000, owner: "Sarah F.", avatar: "SF", probability: 35, daysInStage: 7 },
    { title: "HR Transformation", company: "PeopleFirst AG", value: 125000, owner: "Thomas B.", avatar: "TB", probability: 45, daysInStage: 10 },
  ],
  PROPOSAL: [
    { title: "Full-Stack ERP", company: "Weber Manufacturing", value: 450000, owner: "Thomas B.", avatar: "TB", probability: 60, daysInStage: 15 },
    { title: "Finance Module", company: "TrustBank GmbH", value: 95000, owner: "Sarah F.", avatar: "SF", probability: 55, daysInStage: 6 },
  ],
  NEGOTIATION: [
    { title: "Multi-Year License", company: "TechVenture GmbH", value: 680000, owner: "Thomas B.", avatar: "TB", probability: 80, daysInStage: 20 },
    { title: "Custom Integration", company: "Berger & Partner", value: 156000, owner: "Sarah F.", avatar: "SF", probability: 75, daysInStage: 9 },
  ],
};

export default function SalesPage() {
  const totalPipeline = Object.values(deals).flat().reduce((sum, d) => sum + d.value, 0);
  const weightedPipeline = Object.values(deals).flat().reduce((sum, d) => sum + d.value * (d.probability / 100), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Sales & CRM</h1>
          <p className="text-sm text-muted-foreground">Pipeline, Deals und Forecasting</p>
        </div>
        <Button variant="gold" size="sm"><Plus className="h-4 w-4" />Neuer Deal</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Pipeline-Wert" value={`€${(totalPipeline / 1000).toFixed(0)}k`} change="+18.3%" changeType="positive" icon={TrendingUp} />
        <KPICard title="Gewichteter Wert" value={`€${(weightedPipeline / 1000).toFixed(0)}k`} change="+12.5%" changeType="positive" icon={Target} />
        <KPICard title="Aktive Deals" value={`${Object.values(deals).flat().length}`} change="+3" changeType="positive" icon={Handshake} />
        <KPICard title="Ø Deal-Größe" value={`€${Math.round(totalPipeline / Object.values(deals).flat().length / 1000)}k`} change="+5.2%" changeType="positive" icon={DollarSign} />
      </div>

      {/* Kanban Pipeline */}
      <div className="grid grid-cols-4 gap-4">
        {stages.map((stage) => {
          const stageDeals = deals[stage.key];
          const stageTotal = stageDeals.reduce((s, d) => s + d.value, 0);
          return (
            <div key={stage.key} className="space-y-3">
              {/* Stage Header */}
              <div className="flex items-center justify-between rounded-xl bg-card border border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${stage.color}`} />
                  <span className="text-sm font-semibold">{stage.label}</span>
                  <Badge variant="secondary" className="text-[10px]">{stageDeals.length}</Badge>
                </div>
                <span className="text-xs text-muted-foreground">€{(stageTotal / 1000).toFixed(0)}k</span>
              </div>

              {/* Deal Cards */}
              <div className="space-y-2">
                {stageDeals.map((deal) => (
                  <div
                    key={`${deal.company}-${deal.title}`}
                    className="group cursor-pointer rounded-xl border border-border bg-card p-4 transition-all hover:border-muted-foreground/30 hover:shadow-lg hover:shadow-black/5"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-medium">{deal.title}</p>
                        <p className="text-xs text-muted-foreground">{deal.company}</p>
                      </div>
                      <GripVertical className="h-4 w-4 text-muted-foreground/30 opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-base font-semibold">€{(deal.value / 1000).toFixed(0)}k</span>
                      <div className="flex items-center gap-1.5">
                        <Avatar className="h-5 w-5">
                          <AvatarFallback className="bg-muted text-[8px]">{deal.avatar}</AvatarFallback>
                        </Avatar>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="h-1.5 flex-1 rounded-full bg-muted mr-3">
                        <div
                          className={`h-full rounded-full ${stage.color}`}
                          style={{ width: `${deal.probability}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-muted-foreground">{deal.probability}%</span>
                    </div>
                    <p className="mt-1.5 text-[10px] text-muted-foreground">{deal.daysInStage} Tage in Stage</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
