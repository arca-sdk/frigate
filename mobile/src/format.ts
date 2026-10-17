const dateTime = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

/** A Unix time as a short local date and time, such as "Oct 17, 3:42 PM". */
export function formatDateTime(unixTime: number): string {
  return dateTime.format(new Date(unixTime * 1000));
}
