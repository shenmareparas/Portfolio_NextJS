// Publication and contribution dates are calendar days, independent of the viewer's timezone.
const shortDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});
const longDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatCalendarDate(
  isoDate: string,
  style: "short" | "long" = "short",
) {
  return (style === "long" ? longDate : shortDate).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}
