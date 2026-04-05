"use client";

import {
  Wallet,
  CreditCard,
  Receipt,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Filter,
  Download,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { KPICard } from "@/components/dashboard/KPICard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const cashflowData = [
  { month: "Jan", inflow: 285000, outflow: 198000 },
  { month: "Feb", inflow: 310000, outflow: 205000 },
  { month: "Mär", inflow: 295000, outflow: 215000 },
  { month: "Apr", inflow: 342000, outflow: 220000 },
  { month: "Mai", inflow: 368000, outflow: 235000 },
  { month: "Jun", inflow: 355000, outflow: 228000 },
];

const accounts = [
  { name: "Geschäftskonto", bank: "Deutsche Bank", iban: "DE89 3704 0044 ****", balance: 847320, type: "BANK" },
  { name: "Sparkonto", bank: "Commerzbank", iban: "DE27 2004 1111 ****", balance: 250000, type: "SAVINGS" },
  { name: "Kreditlinie", bank: "Deutsche Bank", iban: "DE52 3704 0044 ****", balance: -45000, type: "CREDIT" },
  { name: "Barkasse", bank: "—", iban: "—", balance: 2840, type: "CASH" },
];

const invoices = [
  { number: "INV-2026-0142", client: "TechVenture GmbH", amount: 45200, status: "PAID", date: "02.04.2026" },
  { number: "INV-2026-0141", client: "Weber Manufacturing", amount: 89000, status: "SENT", date: "28.03.2026" },
  { number: "INV-2026-0140", client: "LogiPro Solutions", amount: 12400, status: "OVERDUE", date: "15.03.2026" },
  { number: "INV-2026-0139", client: "Berger & Partner", amount: 34500, status: "PAID", date: "10.03.2026" },
  { number: "INV-2026-0138", client: "NovaTech AG", amount: 67800, status: "SENT", date: "05.03.2026" },
  { number: "INV-2026-0137", client: "Schneider Consulting", amount: 23100, status: "PAID", date: "01.03.2026" },
];

const statusConfig: Record<string, { variant: "success" | "warning" | "danger" | "info"; label: string }> = {
  PAID: { variant: "success", label: "Bezahlt" },
  SENT: { variant: "info", label: "Gesendet" },
  OVERDUE: { variant: "danger", label: "Überfällig" },
  DRAFT: { variant: "warning", label: "Entwurf" },
};

export default function FinancePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Finanzen</h1>
          <p className="text-sm text-muted-foreground">Konten, Rechnungen und Cashflow</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button variant="gold" size="sm">
            <Plus className="h-4 w-4" />
            Neue Buchung
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Gesamtsaldo" value="€1.055.160" change="+8.3%" changeType="positive" icon={Wallet} />
        <KPICard title="Forderungen" value="€169.200" change="+15.2%" changeType="positive" icon={Receipt} />
        <KPICard title="Verbindlichkeiten" value="€45.000" change="-12.1%" changeType="positive" icon={CreditCard} />
        <KPICard title="Cashflow (MTD)" value="+€122.000" change="+6.8%" changeType="positive" icon={PiggyBank} />
      </div>

      {/* Cashflow Chart + Accounts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Cashflow</h3>
          <p className="text-xs text-muted-foreground mb-4">Einnahmen vs. Ausgaben</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={cashflowData}>
              <defs>
                <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#888", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#888", fontSize: 12 }} tickFormatter={(v) => `€${v / 1000}k`} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }} formatter={(value) => [`€${(Number(value) / 1000).toFixed(0)}k`, ""]} />
              <Area type="monotone" dataKey="inflow" stroke="#22c55e" strokeWidth={2} fill="url(#inflowGrad)" />
              <Area type="monotone" dataKey="outflow" stroke="#ef4444" strokeWidth={2} fill="url(#outflowGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Accounts */}
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Konten</h3>
          <p className="text-xs text-muted-foreground mb-4">{accounts.length} aktive Konten</p>
          <div className="space-y-3">
            {accounts.map((acc) => (
              <div key={acc.name} className="rounded-xl border border-border p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{acc.name}</p>
                  <Badge variant={acc.balance >= 0 ? "success" : "danger"} className="text-[10px]">
                    {acc.type}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{acc.bank}</p>
                <p className={`mt-2 text-lg font-semibold ${acc.balance >= 0 ? "text-foreground" : "text-red-500"}`}>
                  €{acc.balance.toLocaleString("de-DE")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Invoice Table */}
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Rechnungen</h3>
            <p className="text-xs text-muted-foreground">Letzte Ausgangsrechnungen</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Filter className="h-3.5 w-3.5" />Filter</Button>
            <Button variant="gold" size="sm"><Plus className="h-3.5 w-3.5" />Neue Rechnung</Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground">
                <th className="pb-3 pr-4">Nr.</th>
                <th className="pb-3 pr-4">Kunde</th>
                <th className="pb-3 pr-4">Datum</th>
                <th className="pb-3 pr-4 text-right">Betrag</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.number} className="border-b border-border/50 transition-colors hover:bg-muted/30">
                  <td className="py-3 pr-4 text-sm font-mono">{inv.number}</td>
                  <td className="py-3 pr-4 text-sm">{inv.client}</td>
                  <td className="py-3 pr-4 text-sm text-muted-foreground">{inv.date}</td>
                  <td className="py-3 pr-4 text-right text-sm font-semibold">€{inv.amount.toLocaleString("de-DE")}</td>
                  <td className="py-3">
                    <Badge variant={statusConfig[inv.status].variant}>{statusConfig[inv.status].label}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
