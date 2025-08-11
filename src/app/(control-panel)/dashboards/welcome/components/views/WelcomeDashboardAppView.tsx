"use client";
import FusePageSimple from "@fuse/core/FusePageSimple";
import React from "react";
import { motion } from "motion/react";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import WelcomeSelector from "../ui/WelcomeSelector";
import useUser from "@auth/useUser";

function StatCard({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value: string | number;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group flex flex-col gap-2 rounded-xl border border-divider/50 bg-card/60 p-4 shadow-sm backdrop-blur-sm transition-colors dark:border-white/10"
    >
      <div className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/15">
          <FuseSvgIcon size={22}>{icon}</FuseSvgIcon>
        </div>
        <span className="text-sm font-medium text-textSecondary">{title}</span>
      </div>
      <div className="text-2xl font-semibold tracking-tight">{value}</div>
    </motion.div>
  );
}

function QuickAction({
  icon,
  label,
  onClick,
}: {
  icon: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="group relative flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary shadow-sm ring-1 ring-inset ring-primary/20 transition-all hover:bg-primary/15 hover:shadow-md active:translate-y-px active:bg-primary/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:bg-primary/15 dark:text-primary-100 dark:hover:bg-primary/25"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-primary/25 dark:bg-primary/25 dark:group-hover:bg-primary/35">
        <FuseSvgIcon size={18}>{icon}</FuseSvgIcon>
      </span>
      <span className="pr-0.5 tracking-tight">{label}</span>
      {/* subtle sheen effect */}
      <span className="pointer-events-none absolute inset-0 rounded-xl opacity-0 mix-blend-overlay group-hover:opacity-100 [background:linear-gradient(110deg,transparent,rgba(255,255,255,.4),transparent)] transition-opacity" />
      {/* focus ring offset for high contrast mode */}
    </button>
  );
}

function WelcomeDashboardAppView() {
  const { data, isGuest } = useUser();
  const user = data;

  if (isGuest || !user) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-32 text-center">
        <p className="text-lg font-medium">You are not signed in.</p>
        <a
          href="/sign-in"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-contrast shadow hover:opacity-90"
        >
          Go to Sign In
        </a>
      </div>
    );
  }

  return (
    <FusePageSimple
      header={
        <div className="relative isolate overflow-hidden border-b border-divider/60 bg-gradient-to-br from-primary/5 via-primary/0 to-transparent px-4 py-10 shadow-[inset_0_-1px_0_0_rgba(0,0,0,0.04)] dark:from-primary/15 dark:via-primary/5 dark:to-transparent sm:px-8">
          {/* decorative patterns */}
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(circle_at_top_left,black,transparent_70%)] dark:opacity-40">
            <div className="absolute -left-10 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute right-0 top-1/3 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
          </div>
          <div className="mx-auto flex w-full max-w-screen-xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-3">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
              >
                Welcome,{" "}
                {user.firstName || (user as any).displayName || user.email}
              </motion.h1>
              <p className="max-w-prose text-sm text-textSecondary">
                Here's an overview of your vaccination center performance and
                quick links to common tasks.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 sm:justify-end">
              <QuickAction icon="lucide:user-plus" label="New Patient" />
              <QuickAction icon="lucide:calendar-plus" label="Schedule" />
              <QuickAction icon="lucide:file-text" label="Report" />
            </div>
          </div>
        </div>
      }
      content={
        <div className="flex flex-col gap-10 p-6">
          {/* Responsive Stats Grid */}
          <div className="grid gap-4 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            <StatCard icon="lucide:users" title="Patients Today" value="82" />
            <StatCard icon="lucide:syringe" title="Doses Admin." value="150" />
            <StatCard icon="lucide:calendar" title="Appointments" value="64" />
            <StatCard
              icon="lucide:shield-check"
              title="Coverage %"
              value="78%"
            />
            <StatCard icon="lucide:activity" title="Adverse Events" value="2" />
            <StatCard icon="lucide:clock" title="Avg Wait (m)" value="12" />
          </div>

          {/* Main Responsive Layout */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left Column (spans 2) */}
            <div className="flex flex-col gap-6 lg:col-span-2">
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-xl border border-divider/60 bg-card/70 p-6 shadow-sm backdrop-blur-sm dark:border-white/10"
              >
                <h2 className="mb-3 text-lg font-semibold tracking-tight">
                  About This Platform
                </h2>
                <p className="text-sm leading-relaxed text-textSecondary">
                  Manage vaccination operations with real‑time tracking of
                  patients, doses, appointments and staff activities. Role‑based
                  access ensures data security while analytics help improve
                  coverage and efficiency.
                </p>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="rounded-xl border border-divider/60 bg-card/70 p-6 shadow-sm backdrop-blur-sm dark:border-white/10"
              >
                <h2 className="mb-4 text-lg font-semibold tracking-tight">
                  Next Steps
                </h2>
                <ul className="grid gap-3 text-sm">
                  <li className="flex items-start gap-2">
                    <FuseSvgIcon size={16} className="mt-0.5 text-primary">
                      lucide:check-circle
                    </FuseSvgIcon>
                    Verify today's appointment list
                  </li>
                  <li className="flex items-start gap-2">
                    <FuseSvgIcon size={16} className="mt-0.5 text-primary">
                      lucide:check-circle
                    </FuseSvgIcon>
                    Review low stock vaccine batches
                  </li>
                  <li className="flex items-start gap-2">
                    <FuseSvgIcon size={16} className="mt-0.5 text-primary">
                      lucide:check-circle
                    </FuseSvgIcon>
                    Export a coverage report
                  </li>
                </ul>
              </motion.section>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-6">
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-xl border border-divider/60 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-6 shadow-sm backdrop-blur-sm dark:border-white/10"
              >
                <WelcomeSelector />
              </motion.section>
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="rounded-xl border border-divider/60 bg-card/70 p-6 shadow-sm backdrop-blur-sm dark:border-white/10"
              >
                <h2 className="mb-3 text-lg font-semibold tracking-tight">
                  System Status
                </h2>
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <FuseSvgIcon size={16} className="text-green-500">
                        lucide:server
                      </FuseSvgIcon>
                      API
                    </span>
                    <span className="font-medium text-green-500">
                      Operational
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <FuseSvgIcon size={16} className="text-green-500">
                        lucide:database
                      </FuseSvgIcon>
                      DB
                    </span>
                    <span className="font-medium text-green-500">Healthy</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <FuseSvgIcon size={16} className="text-green-500">
                        lucide:shield
                      </FuseSvgIcon>
                      Auth
                    </span>
                    <span className="font-medium text-green-500">OK</span>
                  </div>
                </div>
              </motion.section>
            </div>
          </div>
        </div>
      }
    />
  );
}

export default WelcomeDashboardAppView;
