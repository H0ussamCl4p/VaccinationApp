import PoweredByLinks from "./PoweredByLinks";
import { getWelcomeDashboardCopy } from "../../../app/(control-panel)/dashboards/content/dashboardContent";

/**
 * Global default footer content.
 */
function DefaultFooter() {
  // Centralized footer copy (currently using welcome dashboard bundle)
  const footerCopy = getWelcomeDashboardCopy().footer;
  return (
    <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      {/* Left (always first) intentionally left blank after removing Documentation button */}
      <div className="order-1 flex items-center" />

      {/* Right on mobile (order-2), stays right on larger by pushing with ml-auto */}
      <div className="order-2 ml-auto flex items-center sm:order-3"></div>

      {/* Centered copyright: full row on xs, centered flex item on sm+ */}
      <div className="order-3 w-full text-center text-textSecondary dark:text-textSecondary sm:order-2 sm:w-auto sm:flex-1 sm:text-center">
        <span className="block select-none leading-none">
          {footerCopy?.copyright}
        </span>
        {footerCopy?.madeWith && (
          <span className="mt-1 block text-xs opacity-70">
            {footerCopy.madeWith}
          </span>
        )}
        {footerCopy?.links?.length ? (
          <ul className="mt-2 flex flex-wrap justify-center gap-3 text-xs opacity-80">
            {footerCopy.links.map((l) => (
              <li key={l.key}>
                <a
                  href={l.href}
                  className="hover:underline"
                  rel="noopener noreferrer"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

export default DefaultFooter;
