"use client";
import FusePageSimple from "@fuse/core/FusePageSimple";
import React from "react";
import { motion } from "motion/react";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import WelcomeSelector from "../ui/WelcomeSelector";
import useUser from "@auth/useUser";
import { getWelcomeDashboardCopy } from "../../../content/dashboardContent";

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
  const copy = getWelcomeDashboardCopy();

  if (isGuest || !user) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-32 text-center">
        <p className="text-lg font-medium">{copy.notSignedInMessage}</p>
        <a
          href="/sign-in"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-contrast shadow hover:opacity-90"
        >
          {copy.goToSignIn}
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
                {copy.greetingPrefix}{" "}
                {user.firstName || (user as any).displayName || user.email}
              </motion.h1>
              <p className="max-w-prose text-sm text-textSecondary">
                {copy.overviewIntro}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 sm:justify-end">
              {copy.quickActions.map((qa) => (
                <QuickAction key={qa.key} icon={qa.icon} label={qa.label} />
              ))}
            </div>
          </div>
        </div>
      }
      content={
        <div className="flex flex-col gap-10 p-6">
          {/* Responsive Stats Grid */}
          <div className="grid gap-4 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {copy.stats.map((s) => (
              <StatCard
                key={s.key}
                icon={
                  s.key === "patientsToday"
                    ? "lucide:users"
                    : s.key === "dosesAdmin"
                      ? "lucide:syringe"
                      : s.key === "appointments"
                        ? "lucide:calendar"
                        : s.key === "coveragePercent"
                          ? "lucide:shield-check"
                          : s.key === "adverseEvents"
                            ? "lucide:activity"
                            : s.key === "avgWait"
                              ? "lucide:clock"
                              : "lucide:info"
                }
                title={s.title}
                value={
                  s.key === "coveragePercent"
                    ? "78%"
                    : s.key === "avgWait"
                      ? "12"
                      : s.key === "adverseEvents"
                        ? "2"
                        : s.key === "dosesAdmin"
                          ? "150"
                          : s.key === "appointments"
                            ? "64"
                            : s.key === "patientsToday"
                              ? "82"
                              : ""
                }
              />
            ))}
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
                  {copy.aboutHeading}
                </h2>
                <p className="text-sm leading-relaxed text-textSecondary">
                  {copy.aboutBody}
                </p>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="rounded-xl border border-divider/60 bg-card/70 p-6 shadow-sm backdrop-blur-sm dark:border-white/10"
              >
                <h2 className="mb-4 text-lg font-semibold tracking-tight">
                  {copy.nextStepsHeading}
                </h2>
                <ul className="grid gap-3 text-sm">
                  {copy.nextSteps.map((item) => (
                    <li key={item.key} className="flex items-start gap-2">
                      <FuseSvgIcon size={16} className="mt-0.5 text-primary">
                        lucide:check-circle
                      </FuseSvgIcon>
                      {item.text}
                    </li>
                  ))}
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
                  {copy.systemStatusHeading}
                </h2>
                <div className="flex flex-col gap-3 text-sm">
                  {copy.systemStatusItems.map((s) => (
                    <div
                      key={s.key}
                      className="flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <FuseSvgIcon size={16} className="text-green-500">
                          {s.key === "api"
                            ? "lucide:server"
                            : s.key === "db"
                              ? "lucide:database"
                              : "lucide:shield"}
                        </FuseSvgIcon>
                        {s.label}
                      </span>
                      <span className="font-medium text-green-500">
                        {s.okText}
                      </span>
                    </div>
                  ))}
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
