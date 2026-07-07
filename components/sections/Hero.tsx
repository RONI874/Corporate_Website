"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Inbox,
  LayoutGrid,
  Rocket,
  Users2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  }),
};

const sidebarItems = [
  { icon: Inbox, label: "Inbox" },
  { icon: LayoutGrid, label: "Projects", active: true },
  { icon: Rocket, label: "Deployments" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Users2, label: "Team" },
];

const statTiles = [
  { label: "Uptime SLA", value: "99.98%", trend: "+0.02%" },
  { label: "Deploys / week", value: "87", trend: "+12%" },
  { label: "Active projects", value: "24", trend: "+3" },
];

const issueRows = [
  {
    id: "PEZ-128",
    title: "Ship payment reconciliation service",
    status: "In Progress",
    dot: "bg-amber-400",
    assignee: "SR",
  },
  {
    id: "PEZ-131",
    title: "Migrate media pipeline to edge workers",
    status: "In Review",
    dot: "bg-brand-400",
    assignee: "GA",
  },
  {
    id: "PEZ-134",
    title: "Autoscale inference cluster past 10K RPS",
    status: "Done",
    dot: "bg-emerald-400",
    assignee: "HL",
  },
  {
    id: "PEZ-142",
    title: "Roll out design system v3 tokens",
    status: "Todo",
    dot: "bg-ink-500",
    assignee: "IO",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[36rem] w-[70rem] max-w-none -translate-x-1/2 rounded-full bg-brand-500/10 blur-[140px]" />

      <Container className="relative pt-20 pb-10 sm:pt-28 lg:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            <Link
              href="/services/ai-automation-solutions"
              className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/70 py-1 pr-3 pl-1.5 text-[13px] font-medium text-ink-600 backdrop-blur transition-colors hover:border-ink-300 hover:text-ink-950 dark:border-white/10 dark:bg-white/5 dark:text-ink-300 dark:hover:border-white/20 dark:hover:text-white"
            >
              <span className="rounded-full bg-brand-500/10 px-2 py-0.5 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                New
              </span>
              AI &amp; Automation practice
              <ChevronRight className="h-3.5 w-3.5 text-ink-400" />
            </Link>
          </motion.div>

          <motion.h1
            custom={0.05}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 font-display text-5xl font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient">
              Software, engineered with intent.
            </span>
          </motion.h1>

          <motion.p
            custom={0.1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-600 dark:text-ink-400"
          >
            Pezkovi Soft designs, builds, and scales digital products for
            ambitious businesses — from custom platforms to cloud
            infrastructure and AI-driven automation.
          </motion.p>

          <motion.div
            custom={0.15}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button href="/contact" size="lg">
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button href="/portfolio" variant="ghost" size="lg">
              View our work
              <ChevronRight className="h-4 w-4" />
            </Button>
          </motion.div>

          <motion.div
            custom={0.2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13px] text-ink-500 dark:text-ink-400"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-brand-500 dark:text-brand-400" />
              140+ products shipped
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-brand-500 dark:text-brand-400" />
              94% client retention
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" as const }}
          className="relative mx-auto mt-16 max-w-5xl sm:mt-20"
        >
          <div className="pointer-events-none absolute -top-16 left-1/2 h-72 w-[110%] -translate-x-1/2 rounded-[100%] bg-brand-500/15 blur-[120px]" />

          <div className="relative overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-2xl shadow-ink-950/10 dark:border-white/10 dark:bg-ink-900 dark:shadow-black/40">
            <div className="flex items-center gap-2 border-b border-ink-100 px-4 py-3 dark:border-white/[0.06]">
              <span className="h-2.5 w-2.5 rounded-full bg-ink-200 dark:bg-white/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-200 dark:bg-white/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-200 dark:bg-white/10" />
              <span className="mx-auto -translate-x-3 text-xs font-medium text-ink-400 dark:text-ink-500">
                pezkovi — delivery console
              </span>
            </div>

            <div className="grid lg:grid-cols-[200px_1fr]">
              <div className="hidden flex-col gap-0.5 border-r border-ink-100 p-3 lg:flex dark:border-white/[0.06]">
                <p className="px-2.5 pt-1 pb-2 text-[11px] font-semibold tracking-wide text-ink-400 uppercase dark:text-ink-500">
                  Workspace
                </p>
                {sidebarItems.map((item) => (
                  <span
                    key={item.label}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium",
                      item.active
                        ? "bg-ink-100 text-ink-950 dark:bg-white/[0.07] dark:text-white"
                        : "text-ink-500 dark:text-ink-400",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </span>
                ))}
              </div>

              <div className="space-y-5 p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink-950 dark:text-white">
                    Active engagements
                  </p>
                  <span className="flex items-center gap-1.5 rounded-full border border-ink-200 px-2.5 py-1 text-xs font-medium text-ink-500 dark:border-white/10 dark:text-ink-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Live
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {statTiles.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-ink-100 bg-ink-50/60 p-3.5 dark:border-white/[0.06] dark:bg-white/[0.02]"
                    >
                      <p className="truncate text-xs text-ink-500 dark:text-ink-400">
                        {stat.label}
                      </p>
                      <div className="mt-1 flex items-baseline gap-2">
                        <p className="font-display text-lg font-semibold text-ink-950 sm:text-xl dark:text-white">
                          {stat.value}
                        </p>
                        <span className="text-[11px] font-medium text-emerald-500">
                          {stat.trend}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden rounded-lg border border-ink-100 dark:border-white/[0.06]">
                  {issueRows.map((issue, index) => (
                    <div
                      key={issue.id}
                      className={cn(
                        "flex items-center gap-3 px-3.5 py-2.5",
                        index > 0 &&
                          "border-t border-ink-100 dark:border-white/[0.04]",
                      )}
                    >
                      <span
                        className={cn("h-1.5 w-1.5 rounded-full", issue.dot)}
                      />
                      <span className="w-16 shrink-0 font-mono text-[11px] text-ink-400 dark:text-ink-500">
                        {issue.id}
                      </span>
                      <span className="flex-1 truncate text-[13px] font-medium text-ink-800 dark:text-ink-100">
                        {issue.title}
                      </span>
                      <span className="hidden text-xs text-ink-400 sm:block dark:text-ink-500">
                        {issue.status}
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-[10px] font-semibold text-white">
                        {issue.assignee}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-28 bg-gradient-to-t from-white to-transparent dark:from-ink-950" />
        </motion.div>
      </Container>
    </section>
  );
}
