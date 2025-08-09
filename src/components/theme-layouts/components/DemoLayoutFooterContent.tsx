import PoweredByLinks from "./PoweredByLinks";
import DocumentationButton from "./DocumentationButton";

/**
 * The demo layout footer content.
 */
function DemoLayoutFooterContent() {
  return (
    <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      {/* Left (always first) */}
      <div className="order-1 flex items-center">
        <DocumentationButton />
      </div>

      {/* Right on mobile (order-2), stays right on larger by pushing with ml-auto */}
      <div className="order-2 ml-auto flex items-center sm:order-3">
        <PoweredByLinks />
      </div>

      {/* Centered copyright: full row on xs, centered flex item on sm+ */}
      <div className="order-3 w-full text-center text-textSecondary dark:text-textSecondary sm:order-2 sm:w-auto sm:flex-1 sm:text-center">
        <span className="block select-none leading-none">
          © {new Date().getFullYear()} Vaccination App. All rights reserved.
        </span>
      </div>
    </div>
  );
}

export default DemoLayoutFooterContent;
