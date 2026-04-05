"use client";

import {
  Wallet,
  Users,
  TrendingUp,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownRight,
  Package,
  Clock,
  AlertTriangle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { KPICard } from "@/components/dashboard/KPICard";
import { Badge } from "@/components/ui/badge";

// --- Mock Data ---

const revenueData = [
  { month: "Jul", revenue: 186000, expenses: 142000 },
  { month: "Aug", revenue: 205000, expenses: 148000 },
  { month: "Sep", revenue: 198000, expenses: 151000 },
  { month: "Okt", revenue: 224000, expenses: 155000 },
  { month: "Nov", revenue: 245000, expenses: 160000 },
  { month: "Dez", revenue: 268000, expenses: 165000 },
  { month: "Jan", revenue: 252000, expenses: 158000 },
  { month: "Feb", revenue: 278000, expenses: 162000 },
  { month: "Mär", revenue: 295000, expenses: 170000 },
  { month: "Apr", revenue: 312000, expenses: 175000 },
];

const departmentData = [
  { name: "Engineering", budget: 450000, spent: 380000 },
  { name: "Marketing", budget: 280000, spent: 245000 },
  { name: "Sales", budget: 320000, spent: 290000 },
  { name: "Operations", budget: 200000, spent: 175000 },
  { name: "HR", budget: 150000, spent: 120000 },
];

const pipelineData = [
  { name: "Discovery", value: 12, amount: 840000 },
  { name: "Qualification", value: 8, amount: 620000 },
  { name: "Proposal", value: 5, amount: 450000 },
  { name: "Negotiation", value: 3, amount: 380000 },
];
const PIPELINE_COLORS = ["#a3a3a3", "#737373", "#525252", "#171717"];

const recentTransactions = [
  { id: 1, description: "Lizenzgebühr Q1 — SAP Migration", amount: 45200, type: "INCOME", date: "Heute, 14:23", status: "completed" },
  { id: 2, description: "AWS Cloud Infrastruktur", amount: -12800, type: "EXPENSE", date: "Heute, 11:05", status: "completed" },
  { id: 3, description: "Consulting — Weber Manufacturing", amount: 89000, type: "INCOME", date: "Gestern", status: "pending" },
  { id: 4, description: "Bürobedarf & Ausstattung", amount: -3450, type: "EXPENSE", date: "Gestern", status: "completed" },
  { id: 5, description: "Schulungsprogramm Q2", amount: -15600, type: "EXPENSE", date: "02.04.2026", status: "pending" },
];

const alerts = [
  { id: 1, type: "warning" as const, title: "Niedriger Bestand", message: "3 Artikel unter Mindestbestand", time: "Vor 2 Std." },
  { id: 2, type: "info" as const, title: "Neue Bewerbung", message: "Senior Developer — 3 neue Kandidaten", time: "Vor 4 Std." },
  { id: 3, type: "danger" as const, title: "Rechnung überfällig", message: "INV-2024-0087 — €12.400 seit 14 Tagen", time: "Vor 6 Std." },
  { id: 4, type: "success" as const, title: "Deal abgeschlossen", message: "TechVenture GmbH — €145.000", time: "Vor 8 Std." },
];

const topProducts = [
  { name: "VELYRA Enterprise License", revenue: 485000, units: 12 },
  { name: "Cloud Migration Service", revenue: 320000, units: 8 },
  { name: "AI Analytics Add-on", revenue: 195000, units: 45 },
  { name: "Custom Integration", revenue: 156000, units: 6 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Überblick über alle Geschäftsbereiche — April 2026
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Umsatz (MTD)"
          value="€312.400"
          change="+12.5%"
          changeType="positive"
          icon={Wallet}
          subtitle="Ziel: €350.000"
        />
        <KPICard
          title="Offene Deals"
          value="28"
          change="+3"
          changeType="positive"
          icon={TrendingUp}
          subtitle="Pipeline: €2.29M"
        />
        <KPICard
          title="Mitarbeiter"
          value="147"
          change="+5"
          changeType="positive"
          icon={Users}
          subtitle="4 offene Stellen"
        />
        <KPICard
          title="Bestellungen"
          value="84"
          change="-2.3%"
          changeType="negative"
          icon={ShoppingCart}
          subtitle="12 ausstehend"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Umsatz vs. Ausgaben</h3>
              <p className="text-xs text-muted-foreground">Letzte 10 Monate</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-foreground" />
                Umsatz
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                Ausgaben
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c8a97e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#c8a97e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#888", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#888", fontSize: 12 }} tickFormatter={(v) => `€${v / 1000}k`} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
                formatter={(value) => [`€${(Number(value) / 1000).toFixed(0)}k`, ""]}
              />
              <Area type="monotone" dataKey="revenue" stroke="#c8a97e" strokeWidth={2} fill="url(#revGrad)" />
              <Area type="monotone" dataKey="expenses" stroke="#525252" strokeWidth={1.5} fill="transparent" strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pipeline Donut */}
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Sales Pipeline</h3>
          <p className="text-xs text-muted-foreground">28 aktive Deals</p>
          <div className="mt-4 flex justify-center">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie
                  data={pipelineData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pipelineData.map((_, i) => (
                    <Cell key={i} fill={PIPELINE_COLORS[i]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-2">
            {pipelineData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: PIPELINE_COLORS[i] }}
                  />
                  {item.name}
                </span>
                <span className="text-muted-foreground">{item.value} Deals</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Row: Budget + Transactions */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Department Budget */}
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-4">
            <h3 className="font-semibold">Budget nach Abteilung</h3>
            <p className="text-xs text-muted-foreground">Verbrauch vs. Budget</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={departmentData} layout="vertical" barCategoryGap={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "#888", fontSize: 11 }} tickFormatter={(v) => `€${v / 1000}k`} />
              <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#888", fontSize: 11 }} width={80} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
                formatter={(value) => [`€${(Number(value) / 1000).toFixed(0)}k`, ""]}
              />
              <Bar dataKey="budget" fill="#1f1f1f" radius={[0, 4, 4, 0]} barSize={12} opacity={0.15} />
              <Bar dataKey="spent" fill="#c8a97e" radius={[0, 4, 4, 0]} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Transactions */}
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Letzte Transaktionen</h3>
              <p className="text-xs text-muted-foreground">Heute und gestern</p>
            </div>
            <a href="/finance/transactions" className="text-xs text-[#c8a97e] hover:underline">
              Alle anzeigen
            </a>
          </div>
          <div className="space-y-1">
            {recentTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${tx.amount > 0 ? "bg-emerald-500/10" : "bg-red-500/10"}`}>
                    {tx.amount > 0 ? (
                      <ArrowUpRight className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{tx.description}</p>
                    <p className="text-xs text-muted-foreground">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${tx.amount > 0 ? "text-emerald-500" : "text-red-500"}`}>
                    {tx.amount > 0 ? "+" : ""}€{Math.abs(tx.amount).toLocaleString("de-DE")}
                  </p>
                  <Badge variant={tx.status === "completed" ? "success" : "warning"} className="text-[10px]">
                    {tx.status === "completed" ? "Gebucht" : "Ausstehend"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Third Row: Alerts + Top Products */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Alerts */}
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-4">
            <h3 className="font-semibold">Benachrichtigungen</h3>
            <p className="text-xs text-muted-foreground">Aktuelle Aktivitäten</p>
          </div>
          <div className="space-y-2">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 rounded-lg border border-border p-3"
              >
                <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  alert.type === "warning" ? "bg-amber-500/10" :
                  alert.type === "danger" ? "bg-red-500/10" :
                  alert.type === "success" ? "bg-emerald-500/10" :
                  "bg-blue-500/10"
                }`}>
                  {alert.type === "warning" ? <AlertTriangle className="h-3.5 w-3.5 text-amber-500" /> :
                   alert.type === "danger" ? <Clock className="h-3.5 w-3.5 text-red-500" /> :
                   alert.type === "success" ? <TrendingUp className="h-3.5 w-3.5 text-emerald-500" /> :
                   <Users className="h-3.5 w-3.5 text-blue-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{alert.title}</p>
                  <p className="text-xs text-muted-foreground">{alert.message}</p>
                </div>
                <span className="shrink-0 text-[10px] text-muted-foreground">{alert.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-4">
            <h3 className="font-semibold">Top Produkte</h3>
            <p className="text-xs text-muted-foreground">Nach Umsatz sortiert</p>
          </div>
          <div className="space-y-3">
            {topProducts.map((product, i) => (
              <div key={product.name} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-xs font-semibold text-muted-foreground">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="truncate text-sm font-medium">{product.name}</p>
                    <p className="text-sm font-semibold">€{(product.revenue / 1000).toFixed(0)}k</p>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#c8a97e] to-[#a68b5b]"
                      style={{ width: `${(product.revenue / 485000) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
