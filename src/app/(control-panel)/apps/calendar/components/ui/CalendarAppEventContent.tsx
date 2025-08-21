// Labels feature removed; simplified event rendering
import Box from "@mui/material/Box";
import clsx from "clsx";
import Typography from "@mui/material/Typography";
import { EventContentArg } from "@fullcalendar/core";

type CalendarAppEventContentProps = {
  eventInfo: EventContentArg & { event: Event };
};

/**
 * The event content for the calendar app.
 */
function CalendarAppEventContent(props: CalendarAppEventContentProps) {
  const { eventInfo } = props;

  return (
    <Box
      className={clsx("flex h-5.5 w-full items-center rounded-sm px-2 py-0.5")}
    >
      <Typography className="text-md font-semibold">
        {eventInfo.timeText}
      </Typography>
      <Typography className="text-md truncate px-1">
        {eventInfo.event.title}
      </Typography>
    </Box>
  );
}

export default CalendarAppEventContent;
