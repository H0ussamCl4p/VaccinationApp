import { motion } from "motion/react";
// Removed label-related UI imports
import PageBreadcrumb from "src/components/PageBreadcrumb";
import { useCalendarAppContext } from "../../contexts/CalendarAppContext/useCalendarAppContext";

/**
 * The calendar app sidebar.
 */
function CalendarAppSidebar() {
  useCalendarAppContext();

  return (
    <div className="flex min-h-full flex-auto flex-col px-4 py-2">
      <PageBreadcrumb className="mb-2" />

      <motion.span
        initial={{ x: -20 }}
        animate={{ x: 0, transition: { delay: 0.2 } }}
        className="mb-4 text-3xl font-semibold tracking-tight"
      >
        Calendar
      </motion.span>

      {/* Labels feature removed */}
    </div>
  );
}

export default CalendarAppSidebar;
